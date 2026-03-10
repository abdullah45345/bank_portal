"use client";

import { useEffect, useState } from "react";
import AccountDetailsPage from "../account_pages/accountDetails";
import AccountsSummaryPage from "../account_pages/AccountsSummary";

const pageComponents = {
  accountsummary: AccountsSummaryPage,
  accountdetails: AccountDetailsPage,
};

export default function AccountsStartPage() {
  const [currentPage, setCurrentPage] = useState(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      const pathMatch = hash.match(/#\/accounts\/home\/(\w+)/);
      const pageName = pathMatch ? pathMatch[1].toLowerCase() : "accountsummary";
      setCurrentPage(pageName);
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const Page = pageComponents[currentPage] || AccountsSummaryPage;

  return <Page />;
}
