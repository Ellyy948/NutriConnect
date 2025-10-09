// src/utils/exportData.js
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

/**
 * Export array of objects to CSV
 * @param {Array} data - Array of user objects
 * @param {String} filename - Output file name
 */
export function exportToCSV(data, filename = "users.csv") {
    if (!data || data.length === 0) {
        alert("No data to export!");
        return;
    }

    const headers = Object.keys(data[0]);
    const csvContent =
        headers.join(",") +
        "\n" +
        data.map(row => headers.map(h => JSON.stringify(row[h] ?? "")).join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

/**
 * Export array of objects to PDF
 * @param {Array} data - Array of user objects
 * @param {String} filename - Output file name
 */
export function exportToPDF(data, filename = "users.pdf") {
    if (!data || data.length === 0) {
        alert("No data to export!");
        return;
    }

    const doc = new jsPDF();
    const headers = Object.keys(data[0]);
    const rows = data.map(obj => headers.map(h => obj[h]));

    doc.text("User Information", 14, 10);
    autoTable(doc, {
        startY: 20,
        head: [headers],
        body: rows,
    });

    doc.save(filename);
}
