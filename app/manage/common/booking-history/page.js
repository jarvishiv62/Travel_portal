"use client";
import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { useReactToPrint } from "react-to-print";
import {
  COMPANY_NAME,
  COMPANY_EMAIL,
  COMPANY_ADDRESS,
  // COMPANY_STATE,
  COMPANY_GSTIN,
  // COMPANY_AUTHORITY,
  // SOCIAL_FACEBOOK,
  // SOCIAL_INSTAGRAM,
  // SOCIAL_TWITTER,
  // SOCIAL_LINKEDIN,
} from "@/app/config";
export default function PrintInvoicePage() {
  const params = useParams();
  const [invoiceData, setInvoiceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const componentRef = useRef();

  useReactToPrint({
    content: () => componentRef.current,
    documentTitle: `Invoice-${invoiceData?.invoiceNumber}`,
    pageStyle: `
      @page {
        size: A4;
        margin: 20mm;
      }
      body {
        font-family: 'Arial', sans-serif;
        line-height: 1.4;
      }
    `,
  });

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setInvoiceData({
        bookingId: params["booking-id"],
        invoiceNumber: "INV-2024-001",
        date: "2024-08-29",
        dueDate: "2024-09-15",
        customer: {
          name: "Johnny lever",
          email: "john@example.com",
          phone: "9876543210",
          address: "123 Main Street, Mumbai, Maharashtra 400001",
        },
        company: {
          name: COMPANY_NAME,
          address: COMPANY_ADDRESS,
          phone: "9876543210",
          email: COMPANY_EMAIL,
          gst: COMPANY_GSTIN,
        },
        items: [
          {
            id: 1,
            description: "Premium Ocean View Resort - 2 Nights",
            quantity: 1,
            rate: 4500,
            amount: 9000,
          },
          {
            id: 2,
            description: "Airport Transfer",
            quantity: 2,
            rate: 800,
            amount: 1600,
          },
        ],
        subtotal: 10600,
        tax: 1908,
        total: 12508,
        paymentStatus: "Paid",
        paymentMethod: "Online Payment",
      });
      setLoading(false);
    }, 1000);
  }, [params]);

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading invoice...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="container mt-5 pt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 >Invoice Details</h2>
          <div className="d-flex gap-2">
            <button className="btn btn-primary btn-sm">
              <i className="fas fa-print me-2"></i>Print Invoice
            </button>
            <button className="btn btn-outline-primary btn-sm">
              <i className="fas fa-download me-2"></i>Download PDF
            </button>
          </div>
        </div>

        {/* Invoice Content */}
        <div
          ref={componentRef}
          className="bg-white p-4 shadow-travel rounded-travel"
        >
          {/* Header */}
          <div className="row mb-4 text-black">
            <div className="col-md-6">
              <h3>{invoiceData.company.name}</h3>
              <p className="text-black mb-1">{invoiceData.company.address}</p>
              <p className="text-black mb-1">
                Phone: {invoiceData.company.phone}
              </p>
              <p className="text-black mb-1">
                Email: {invoiceData.company.email}
              </p>
              <p className="text-black">GST No: {invoiceData.company.gst}</p>
            </div>
            <div className="col-md-6 text-md-end">
              <h2 className="text-primary">INVOICE</h2>
              <p>
                <strong>Invoice No:</strong> {invoiceData.invoiceNumber}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(invoiceData.date).toLocaleDateString()}
              </p>
              <p>
                <strong>Due Date:</strong>{" "}
                {new Date(invoiceData.dueDate).toLocaleDateString()}
              </p>
              <span
                className={`badge ${
                  invoiceData.paymentStatus === "Paid"
                    ? "bg-success"
                    : "bg-warning"
                } fs-6`}
              >
                {invoiceData.paymentStatus}
              </span>
            </div>
          </div>

          {/* Customer Details */}
          <div className="row mb-4">
            <div className="col-md-6 text-black">
              <h5>Bill To:</h5>
              <div className="bg-light p-3 rounded">
                <p className="mb-1">
                  <strong>{invoiceData.customer.name}</strong>
                </p>
                <p className="mb-1">{invoiceData.customer.address}</p>
                <p className="mb-1">Phone: {invoiceData.customer.phone}</p>
                <p className="mb-0">Email: {invoiceData.customer.email}</p>
              </div>
            </div>
          </div>

          {/* Items Table */}
          <div className="table-responsive mb-4">
            <table className="table table-striped">
              <thead className="bg-primary text-white">
                <tr>
                  <th>Description</th>
                  <th className="text-center">Qty</th>
                  <th className="text-end">Rate</th>
                  <th className="text-end">Amount</th>
                </tr>
              </thead>
              <tbody>
                {invoiceData.items.map((item) => (
                  <tr key={item.id}>
                    <td>{item.description}</td>
                    <td className="text-center">{item.quantity}</td>
                    <td className="text-end">₹{item.rate.toLocaleString()}</td>
                    <td className="text-end">
                      ₹{item.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="row text-black">
            <div className="col-md-6">
              <div className="border border-dark p-3 rounded">
                <h6>Payment Information</h6>
                <p className="mb-1">
                  <strong>Method:</strong> {invoiceData.paymentMethod}
                </p>
                <p className="mb-1">
                  <strong>Status:</strong> {invoiceData.paymentStatus}
                </p>
                <p className="mb-0">
                  <strong>Transaction ID:</strong> TXN123456789
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <table className="table table-borderless">
                <tbody>
                  <tr>
                    <td className="text-end">
                      <strong>Subtotal:</strong>
                    </td>
                    <td className="text-end">
                      ₹{invoiceData.subtotal.toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="text-end">
                      <strong>Tax (18% GST):</strong>
                    </td>
                    <td className="text-end">
                      ₹{invoiceData.tax.toLocaleString()}
                    </td>
                  </tr>
                  <tr className="border-top">
                    <td className="text-end">
                      <strong>Total:</strong>
                    </td>
                    <td className="text-end">
                      <strong className="h5 text-success">
                        ₹{invoiceData.total.toLocaleString()}
                      </strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-5 pt-3 border-top text-black">
            <div className="row">
              <div className="col-md-6">
                <h6>Terms & Conditions:</h6>
                <ul className="small text-black">
                  <li>Payment due within 15 days</li>
                  <li>Late payment charges may apply</li>
                  <li>All prices are inclusive of taxes</li>
                </ul>
              </div>
              <div className="col-md-6 text-md-end">
                <p className="small text-black">
                  Thank you for choosing {COMPANY_NAME}!
                </p>
                <p className="small text-black">For queries: {COMPANY_EMAIL}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
