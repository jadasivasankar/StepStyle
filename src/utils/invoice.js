
import { money } from '../context/StoreContext.jsx';

export function printInvoice(order) {
  if (!order) return;

  const invoiceWindow = window.open('', '_blank', 'width=850,height=900');

  if (!invoiceWindow) {
    window.alert('Please allow pop-ups to view and print your invoice.');
    return;
  }

  const rows = (order.items || []).map(item => `
    <tr>
      <td>${escapeHtml(item.name)}</td>
      <td>${escapeHtml(item.color || '-')}</td>
      <td>UK ${escapeHtml(item.size)}</td>
      <td>${item.qty}</td>
      <td>${money(item.price)}</td>
      <td>${money(item.price * item.qty)}</td>
    </tr>`).join('');

  invoiceWindow.document.write(`<!doctype html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Invoice ${escapeHtml(order.id)}</title>

      <style>
        * {
          box-sizing: border-box;
        }

        body {
          font-family: Arial, sans-serif;
          color: #252039;
          margin: 0;
          padding: 36px;
          background: #fff;
        }

        .top {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          border-bottom: 3px solid #7650b5;
          padding-bottom: 18px;
        }

        h1 {
          margin: 0;
          color: #7650b5;
          font-size: 30px;
        }

        .muted {
          color: #666;
          font-size: 13px;
          line-height: 1.6;
        }

        h2 {
          font-size: 19px;
          margin: 26px 0 8px;
        }

        .meta {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
          margin-top: 20px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 22px;
          font-size: 13px;
        }

        th, td {
          padding: 11px 8px;
          border-bottom: 1px solid #e7e2ef;
          text-align: left;
        }

        th {
          background: #f3effa;
        }

        .total {
          margin: 22px 0 0 auto;
          width: 260px;
        }

        .total div {
          display: flex;
          justify-content: space-between;
          padding: 7px 0;
        }

        .grand {
          font-weight: bold;
          font-size: 19px;
          border-top: 2px solid #7650b5;
          margin-top: 5px;
          padding-top: 12px !important;
        }

        .thanks {
          text-align: center;
          margin-top: 42px;
          color: #7650b5;
          font-weight: bold;
        }

        @media print {
          body {
            padding: 18px;
          }

          .no-print {
            display: none;
          }
        }
      </style>
    </head>

    <body>
      <div class="top">
        <div>
          <h1>StepStyle</h1>
          <div class="muted">Footwear Invoice</div>
        </div>

        <div>
          <b>INVOICE</b>
          <div class="muted">
            Order: ${escapeHtml(order.id)}<br>
            Date: ${new Date(order.date).toLocaleString('en-IN')}
          </div>
        </div>
      </div>

      <div class="meta">
        <div>
          <h2>Bill to / Ship to</h2>
          <div class="muted">
            ${escapeHtml(order.customer || '')}<br>
            ${escapeHtml(order.address || '')}
          </div>
        </div>

        <div>
          <h2>Payment details</h2>
          <div class="muted">
            Method: ${escapeHtml(order.payment || '')}<br>
            Status: ${escapeHtml(order.status || 'Placed')}
          </div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Colour</th>
            <th>Size</th>
            <th>Qty</th>
            <th>Unit price</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          ${rows}
        </tbody>
      </table>

      <div class="total">
        <div>
          <span>Order total</span>
          <b>${money(order.total)}</b>
        </div>

        <div class="grand">
          <span>Total paid / payable</span>
          <span>${money(order.total)}</span>
        </div>
      </div>

      <p class="thanks">
        Thank you for shopping with StepStyle!
      </p>

      <button class="no-print" onclick="window.print()">
        Print / Save as PDF
      </button>

      <script>
        window.onload = () => window.print();
      </script>
    </body>
    </html>`);

  invoiceWindow.document.close();
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}
