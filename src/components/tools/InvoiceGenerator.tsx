"use client";

import { useState, useMemo, useCallback, useRef } from "react";

interface LineItem {
  id: number;
  description: string;
  quantity: number;
  unitPrice: number;
}

let nextId = 1;

function genInvoiceNumber(): string {
  const d = new Date();
  return `INV-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${String(Math.floor(Math.random() * 9999)).padStart(4, "0")}`;
}

function todayStr(): string {
  return new Date().toISOString().split("T")[0];
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function formatCurrency(n: number): string {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

export default function InvoiceGenerator() {
  const [businessName, setBusinessName] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientAddress, setClientAddress] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState(genInvoiceNumber);
  const [invoiceDate, setInvoiceDate] = useState(todayStr);
  const [dueDate, setDueDate] = useState(() => addDays(todayStr(), 30));
  const [taxRate, setTaxRate] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [notes, setNotes] = useState("");
  const [items, setItems] = useState<LineItem[]>([
    { id: nextId++, description: "", quantity: 1, unitPrice: 0 },
  ]);
  const printRef = useRef<HTMLDivElement>(null);

  const addItem = () => {
    setItems([...items, { id: nextId++, description: "", quantity: 1, unitPrice: 0 }]);
  };

  const removeItem = (id: number) => {
    if (items.length > 1) setItems(items.filter((i) => i.id !== id));
  };

  const updateItem = (id: number, field: keyof LineItem, value: string | number) => {
    setItems(items.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
  };

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.quantity * i.unitPrice, 0), [items]);
  const discountAmount = useMemo(() => (subtotal * discount) / 100, [subtotal, discount]);
  const taxableAmount = useMemo(() => subtotal - discountAmount, [subtotal, discountAmount]);
  const taxAmount = useMemo(() => (taxableAmount * taxRate) / 100, [taxableAmount, taxRate]);
  const total = useMemo(() => taxableAmount + taxAmount, [taxableAmount, taxAmount]);

  const handlePrint = useCallback(() => {
    const content = printRef.current;
    if (!content) return;
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`<!DOCTYPE html><html><head><title>Invoice ${invoiceNumber}</title><style>
      body { font-family: Arial, sans-serif; padding: 40px; color: #111; }
      .header { display: flex; justify-content: space-between; margin-bottom: 32px; }
      .header h1 { font-size: 28px; color: #2563eb; margin: 0; }
      .info { margin-bottom: 24px; }
      .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px; }
      .info-block h3 { margin: 0 0 4px; font-size: 12px; text-transform: uppercase; color: #666; }
      .info-block p { margin: 0; font-size: 14px; white-space: pre-line; }
      table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
      th { background: #f3f4f6; text-align: left; padding: 8px 12px; font-size: 12px; text-transform: uppercase; color: #666; }
      td { padding: 8px 12px; border-bottom: 1px solid #e5e7eb; font-size: 14px; }
      .totals { margin-left: auto; width: 280px; }
      .totals .row { display: flex; justify-content: space-between; padding: 4px 0; font-size: 14px; }
      .totals .total-row { font-weight: bold; font-size: 18px; border-top: 2px solid #111; padding-top: 8px; margin-top: 4px; }
      .notes { margin-top: 24px; font-size: 13px; color: #666; }
      @media print { body { padding: 0; } }
    </style></head><body>`);
    win.document.write(`<div class="header"><h1>INVOICE</h1><div style="text-align:right"><strong>${invoiceNumber}</strong><br/>Date: ${invoiceDate}<br/>Due: ${dueDate}</div></div>`);
    win.document.write(`<div class="info-grid"><div class="info-block"><h3>From</h3><p>${businessName || "Your Business"}\n${businessAddress}</p></div><div class="info-block"><h3>Bill To</h3><p>${clientName || "Client"}\n${clientAddress}</p></div></div>`);
    win.document.write(`<table><thead><tr><th>Description</th><th>Qty</th><th>Unit Price</th><th>Amount</th></tr></thead><tbody>`);
    items.forEach((item) => {
      win.document.write(`<tr><td>${item.description || "-"}</td><td>${item.quantity}</td><td>${formatCurrency(item.unitPrice)}</td><td>${formatCurrency(item.quantity * item.unitPrice)}</td></tr>`);
    });
    win.document.write(`</tbody></table>`);
    win.document.write(`<div class="totals"><div class="row"><span>Subtotal</span><span>${formatCurrency(subtotal)}</span></div>`);
    if (discount > 0) win.document.write(`<div class="row"><span>Discount (${discount}%)</span><span>-${formatCurrency(discountAmount)}</span></div>`);
    if (taxRate > 0) win.document.write(`<div class="row"><span>Tax (${taxRate}%)</span><span>${formatCurrency(taxAmount)}</span></div>`);
    win.document.write(`<div class="row total-row"><span>Total</span><span>${formatCurrency(total)}</span></div></div>`);
    if (notes) win.document.write(`<div class="notes"><strong>Notes:</strong><br/>${notes}</div>`);
    win.document.write(`</body></html>`);
    win.document.close();
    setTimeout(() => { win.print(); }, 300);
  }, [invoiceNumber, invoiceDate, dueDate, businessName, businessAddress, clientName, clientAddress, items, subtotal, discount, discountAmount, taxRate, taxAmount, total, notes]);

  const handleReset = () => {
    setBusinessName("");
    setBusinessAddress("");
    setClientName("");
    setClientAddress("");
    setInvoiceNumber(genInvoiceNumber());
    setInvoiceDate(todayStr());
    setDueDate(addDays(todayStr(), 30));
    setTaxRate(0);
    setDiscount(0);
    setNotes("");
    setItems([{ id: nextId++, description: "", quantity: 1, unitPrice: 0 }]);
  };

  return (
    <div>
      {/* Form */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Your Business Name</label>
            <input type="text" value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="Your Business Inc." className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Your Address</label>
            <input type="text" value={businessAddress} onChange={(e) => setBusinessAddress(e.target.value)} placeholder="123 Main St, City, State" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Client Name</label>
            <input type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Client LLC" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Client Address</label>
            <input type="text" value={clientAddress} onChange={(e) => setClientAddress(e.target.value)} placeholder="456 Oak Ave, City, State" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Invoice Number</label>
            <input type="text" value={invoiceNumber} onChange={(e) => setInvoiceNumber(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Invoice Date</label>
            <input type="date" value={invoiceDate} onChange={(e) => setInvoiceDate(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Due Date</label>
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        {/* Line Items */}
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Line Items</label>
          <div className="space-y-2">
            {items.map((item) => (
              <div key={item.id} className="flex gap-2">
                <input type="text" value={item.description} onChange={(e) => updateItem(item.id, "description", e.target.value)} placeholder="Description" className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
                <input type="number" value={item.quantity} onChange={(e) => updateItem(item.id, "quantity", Math.max(1, Number(e.target.value)))} min="1" className="w-20 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" placeholder="Qty" />
                <input type="number" value={item.unitPrice} onChange={(e) => updateItem(item.id, "unitPrice", Math.max(0, Number(e.target.value)))} min="0" step="0.01" className="w-28 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" placeholder="Price" />
                <span className="flex w-24 items-center justify-end text-sm font-medium text-gray-700 dark:text-gray-300">{formatCurrency(item.quantity * item.unitPrice)}</span>
                <button onClick={() => removeItem(item.id)} className="rounded-lg border border-red-300 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/20" title="Remove">&times;</button>
              </div>
            ))}
          </div>
          <button onClick={addItem} className="mt-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">+ Add Item</button>
        </div>

        <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Tax Rate (%)</label>
            <input type="number" value={taxRate} onChange={(e) => setTaxRate(Math.max(0, Number(e.target.value)))} min="0" step="0.1" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Discount (%)</label>
            <input type="number" value={discount} onChange={(e) => setDiscount(Math.max(0, Number(e.target.value)))} min="0" step="0.1" className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Notes</label>
            <input type="text" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Payment terms, thank you note..." className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100" />
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={handlePrint} className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700">Download as PDF</button>
          <button onClick={handleReset} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800">Reset</button>
        </div>
      </div>

      {/* Invoice Preview */}
      <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900" ref={printRef}>
        <div className="mb-6 flex items-start justify-between">
          <h2 className="text-2xl font-bold text-primary-600 dark:text-primary-400">INVOICE</h2>
          <div className="text-right text-sm text-gray-600 dark:text-gray-400">
            <p className="font-semibold text-gray-900 dark:text-gray-100">{invoiceNumber}</p>
            <p>Date: {invoiceDate}</p>
            <p>Due: {dueDate}</p>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-6">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">From</p>
            <p className="font-medium text-gray-900 dark:text-gray-100">{businessName || "Your Business"}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{businessAddress || "-"}</p>
          </div>
          <div>
            <p className="mb-1 text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">Bill To</p>
            <p className="font-medium text-gray-900 dark:text-gray-100">{clientName || "Client"}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{clientAddress || "-"}</p>
          </div>
        </div>

        <table className="mb-6 w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="py-2 text-left text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">Description</th>
              <th className="py-2 text-right text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">Qty</th>
              <th className="py-2 text-right text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">Unit Price</th>
              <th className="py-2 text-right text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">Amount</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-b border-gray-100 dark:border-gray-800">
                <td className="py-2 text-gray-900 dark:text-gray-100">{item.description || "-"}</td>
                <td className="py-2 text-right text-gray-700 dark:text-gray-300">{item.quantity}</td>
                <td className="py-2 text-right text-gray-700 dark:text-gray-300">{formatCurrency(item.unitPrice)}</td>
                <td className="py-2 text-right font-medium text-gray-900 dark:text-gray-100">{formatCurrency(item.quantity * item.unitPrice)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="ml-auto w-64">
          <div className="flex justify-between py-1 text-sm text-gray-700 dark:text-gray-300">
            <span>Subtotal</span><span>{formatCurrency(subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between py-1 text-sm text-gray-700 dark:text-gray-300">
              <span>Discount ({discount}%)</span><span>-{formatCurrency(discountAmount)}</span>
            </div>
          )}
          {taxRate > 0 && (
            <div className="flex justify-between py-1 text-sm text-gray-700 dark:text-gray-300">
              <span>Tax ({taxRate}%)</span><span>{formatCurrency(taxAmount)}</span>
            </div>
          )}
          <div className="mt-1 flex justify-between border-t-2 border-gray-900 pt-2 dark:border-gray-100">
            <span className="text-lg font-bold text-gray-900 dark:text-gray-100">Total</span>
            <span className="text-lg font-bold text-primary-600 dark:text-primary-400">{formatCurrency(total)}</span>
          </div>
        </div>

        {notes && (
          <div className="mt-6 border-t border-gray-200 pt-4 dark:border-gray-700">
            <p className="text-xs font-semibold uppercase text-gray-500 dark:text-gray-400">Notes</p>
            <p className="text-sm text-gray-700 dark:text-gray-300">{notes}</p>
          </div>
        )}
      </div>

      {/* How to Use */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">How to Use</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <ol className="list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-300">
            <li>Fill in your business name, address, and your client&apos;s details.</li>
            <li>Add line items with descriptions, quantities, and unit prices.</li>
            <li>Set tax rate and discount percentage if applicable.</li>
            <li>Review the invoice preview below the form.</li>
            <li>Click &quot;Download as PDF&quot; to open a print-friendly version you can save as PDF.</li>
          </ol>
        </div>
      </div>

      {/* About */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">About This Tool</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-700 dark:text-gray-300">
            This Invoice Generator creates professional invoices directly in your browser without any server processing or account creation. Invoice numbers are auto-generated using a date-based format for easy tracking. The tool calculates subtotals, discounts, taxes, and grand totals automatically. Use your browser&apos;s &quot;Save as PDF&quot; option in the print dialog to download a clean PDF version of the invoice.
          </p>
        </div>
      </div>

      {/* FAQ */}
      <div className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100">FAQ</h2>
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Is my data stored anywhere?</h3>
              <p className="text-gray-700 dark:text-gray-300">No. Everything runs locally in your browser. No data is sent to any server.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">How do I save the invoice as a PDF?</h3>
              <p className="text-gray-700 dark:text-gray-300">Click &quot;Download as PDF&quot; and in the print dialog that opens, select &quot;Save as PDF&quot; as the destination instead of a printer.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I change the currency?</h3>
              <p className="text-gray-700 dark:text-gray-300">The tool defaults to USD formatting. You can manually type any currency symbol in description fields for reference.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">How is the invoice number generated?</h3>
              <p className="text-gray-700 dark:text-gray-300">It uses the format INV-YYYYMMDD-XXXX where XXXX is a random 4-digit number. You can edit it to match your own numbering system.</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 dark:text-gray-100">Can I add more than one line item?</h3>
              <p className="text-gray-700 dark:text-gray-300">Yes, click the &quot;+ Add Item&quot; button to add as many line items as you need. Remove any item by clicking the X button next to it.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
