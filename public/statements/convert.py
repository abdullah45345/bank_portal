import pdfplumber
import json
import os
import re
from datetime import datetime

folder = "."

all_statements = []

previous_ending_balance = None  # to track month-to-month balances

for file in sorted(os.listdir(folder)):

    if file.endswith(".pdf"):

        with pdfplumber.open(file) as pdf:
            text = ""
            for page in pdf.pages:
                text += page.extract_text() + "\n"

        data = {}
        data["file"] = file

        # Account number
        acc = re.search(r'Account number:\s*(\d+)', text)
        if acc:
            data["account_number"] = acc.group(1)

        # Transactions
        transactions = []

        pattern = r'(\d{1,2}/\d{1,2})\s+(.*?)\s+([\d,]+\.\d{2})'

        # Temporary list to store transactions before calculating current balance
        temp_txns = []

        for match in re.findall(pattern, text):
            date_str, desc, amount = match
            amount_value = float(amount.replace(",", ""))

            # Determine type
            desc_lower = desc.lower()
            if "deposit" in desc_lower or "zelle from" in desc_lower:
                txn_type = "credit"
            elif "zelle to" in desc_lower or "ach debit" in desc_lower or "withdrawal" in desc_lower:
                txn_type = "debit"
            else:
                txn_type = "unknown"

            # Parse full date
            full_date = datetime.strptime(f"{date_str}/2025", "%m/%d/%Y")

            temp_txns.append({
                "date": full_date.strftime("%m/%d/%y"),  # MM/DD/YY format
                "description": desc.strip(),
                "amount": amount_value,
                "type": txn_type
            })

        # Sort transactions by date
        temp_txns.sort(key=lambda x: datetime.strptime(x["date"], "%m/%d/%y"))

        # Calculate starting and ending balance
        total_credits = sum(txn["amount"] for txn in temp_txns if txn["type"] == "credit")
        total_debits = sum(txn["amount"] for txn in temp_txns if txn["type"] == "debit")

        # Starting balance
        if previous_ending_balance is not None:
            starting_balance = previous_ending_balance
        else:
            ending_balance_in_pdf = re.search(r'Ending balance.*?\$([\d,]+\.\d+)', text)
            if ending_balance_in_pdf:
                ending_balance = float(ending_balance_in_pdf.group(1).replace(",", ""))
                starting_balance = ending_balance - total_credits + total_debits
            else:
                starting_balance = 0.0

        # Compute current_balance for each transaction
        running_balance = starting_balance
        for txn in temp_txns:
            if txn["type"] == "credit":
                running_balance += txn["amount"]
            elif txn["type"] == "debit":
                running_balance -= txn["amount"]

            txn["current_balance"] = round(running_balance, 2)

        # Ending balance
        ending_balance = running_balance
        previous_ending_balance = ending_balance  # carry forward

        data["starting_balance"] = round(starting_balance, 2)
        data["ending_balance"] = round(ending_balance, 2)
        data["transactions"] = temp_txns

        all_statements.append(data)

with open("statements.json", "w") as f:
    json.dump(all_statements, f, indent=2)

print("Done. JSON created with starting, ending, and current balances.")