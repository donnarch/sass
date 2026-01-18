import React, { useState } from "react";
import { CheckCircle, AlertCircle, Download } from "lucide-react";
import { useTheme } from "../../hooks/useTheme";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import { mockTransactionsData } from "../../data/mockTransactionsData";

const TransactionsPage = ({ isDark }) => {
  const [transactions] = useState(mockTransactionsData);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const paginatedTransactions = transactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(transactions.length / itemsPerPage);

  const getStatusBadge = (status) => {
    switch (status) {
      case "Completed":
        return (
          <Badge variant="success">
            <CheckCircle size={14} />
            Completed
          </Badge>
        );
      case "Pending":
        return (
          <Badge variant="pending">
            <AlertCircle size={14} />
            Pending
          </Badge>
        );
      case "Failed":
        return (
          <Badge variant="danger">
            <AlertCircle size={14} />
            Failed
          </Badge>
        );
      default:
        return <Badge>{status}</Badge>;
    }
  };

  // ============ EXPORT CSV ============
  const handleExportCSV = () => {
    // Create CSV headers
    const headers = ["User", "Plan", "Amount", "Status", "Method", "Date"];

    // Create CSV rows
    const rows = transactions.map((tx) => [
      tx.user,
      tx.plan,
      `${tx.amount}`,
      tx.status,
      tx.method,
      tx.date,
    ]);

    // Combine headers and rows
    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n");

    // Create blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);

    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `transactions-${new Date().toISOString().split("T")[0]}.csv`
    );
    link.style.visibility = "hidden";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Transactions</h1>
          <p
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
          >
            {transactions.length} total transactions
          </p>
        </div>
        <Button variant="secondary" onClick={handleExportCSV}>
          <Download size={18} className="mr-2" /> Export CSV
        </Button>
      </div>

      <Card isDark={isDark}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr
                className={`border-b ${
                  isDark ? "border-gray-700" : "border-gray-200"
                }`}
              >
                <th className="text-left py-3 px-4 font-bold">User</th>
                <th className="text-left py-3 px-4 font-bold">Plan</th>
                <th className="text-left py-3 px-4 font-bold">Amount</th>
                <th className="text-left py-3 px-4 font-bold">Status</th>
                <th className="text-left py-3 px-4 font-bold">Method</th>
                <th className="text-left py-3 px-4 font-bold">Date</th>
              </tr>
            </thead>
            <tbody>
              {paginatedTransactions.map((tx) => (
                <tr
                  key={tx.id}
                  className={`border-b ${
                    isDark
                      ? "border-gray-700 hover:bg-gray-700"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <td className="py-3 px-4 font-medium">{tx.user}</td>
                  <td className="py-3 px-4">
                    <Badge variant="default">{tx.plan}</Badge>
                  </td>
                  <td className="py-3 px-4 font-semibold">${tx.amount}</td>
                  <td className="py-3 px-4">{getStatusBadge(tx.status)}</td>
                  <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                    {tx.method}
                  </td>
                  <td className="py-3 px-4">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-700">
          <span
            className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}
          >
            Page {totalPages === 0 ? 0 : currentPage} of {totalPages}
          </span>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                if (currentPage > 1) {
                  setCurrentPage(currentPage - 1);
                }
              }}
              disabled={currentPage === 1 || totalPages === 0}
            >
              Previous
            </Button>
            <span
              className={`px-4 py-2 rounded-lg text-sm font-medium ${
                isDark ? "bg-gray-700" : "bg-gray-100"
              }`}
            >
              {totalPages === 0 ? 0 : currentPage}
            </span>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                if (currentPage < totalPages) {
                  setCurrentPage(currentPage + 1);
                }
              }}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              Next
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default TransactionsPage;
