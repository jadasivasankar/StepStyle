
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  useStore,
  money
} from '../context/StoreContext.jsx';

const starter =
  'Hi! I’m StepStyle AI 👟 Tell me what kind of shoes you need, your budget or your preferred size.';

export default function AIAssistant() {
  const { products } = useStore();

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const [messages, setMessages] = useState([
    {
      from: 'ai',
      text: starter
    }
  ]);

  const nav = useNavigate();

  // Generate assistant response
  const reply = value => {
    const q = value.toLowerCase();

    let found = products.filter(product => {
      const hay = `
        ${product.name}
        ${product.brand}
        ${product.category}
        ${product.desc}
      `.toLowerCase();

      const categoryMatch = [
        'sports',
        'casual',
        'formal',
        'sandals',
        'kids'
      ].some(
        category =>
          q.includes(category) &&
          product.category.toLowerCase() === category
      );

      const words = q
        .split(/\W+/)
        .filter(
          word =>
            word.length > 2 &&
            ![
              'shoe',
              'shoes',
              'under',
              'with',
              'show',
              'find',
              'want',
              'need',
              'size',
              'budget',
              'price'
            ].includes(word)
        );

      return (
        categoryMatch ||
        words.some(word => hay.includes(word))
      );
    });

    // Budget filter
    const budget = q.match(
      /(?:under|below|less than|within)\s*₹?\s*(\d{3,5})/
    );

    if (budget) {
      found = found.filter(
        product => product.price <= Number(budget[1])
      );
    }

    // Shoe size filter
    const size = q.match(
      /(?:size|uk)\s*(\d{1,2})/
    );

    if (size) {
      found = found.filter(
        product =>
          (product.sizes || [])
            .map(Number)
            .includes(Number(size[1]))
      );
    }

    // Help with website features
    if (
      /order|cancel|payment|upi|delivery|return|cart|login|help/.test(q) &&
      !found.length
    ) {
      if (/cancel/.test(q)) {
        return 'To cancel an order, open My Orders and choose Cancel order. You’ll be asked to enter a reason before confirming.';
      }

      if (/upi|payment/.test(q)) {
        return 'At checkout, select UPI to view the demo UPI ID and payment instructions. This project simulates payment; it does not transfer real money.';
      }

      if (/cart/.test(q)) {
        return 'Open your cart from the bag icon. Check each shoe size and quantity before proceeding to checkout.';
      }

      if (/login/.test(q)) {
        return 'Create a customer account or log in before checkout. Your demo account is saved in this browser.';
      }

      return 'I can help you search shoes by category, brand, budget and UK size. You can also ask about cart, UPI checkout or cancelling an order.';
    }

    // No matching products
    if (!found.length) {
      return 'I couldn’t find an exact match. Try “sports shoes under 3000 size 8” or browse all products in Shop.';
    }

    // Display up to four matches
    const picks = found.slice(0, 4);

    return `Here ${
      picks.length === 1 ? 'is a match' : 'are some matches'
    }:\n${picks
      .map(
        product =>
          `• ${product.name} — ${money(product.price)} (${product.category}, sizes ${(product.sizes || []).join(', ')})`
      )
      .join('\n')}\nTap “View matches” to see them in the shop.`;
  };

  // Send user message
  const send = value => {
    const clean = value.trim();

    if (!clean) return;

    const answer = reply(clean);

    setMessages(current => [
      ...current,
      {
        from: 'user',
        text: clean
      },
      {
        from: 'ai',
        text: answer
      }
    ]);

    setQuery('');
  };

  const lastAI =
    messages[messages.length - 1]?.text || '';

  const hasMatches =
    lastAI.includes('View matches');

  // Find products mentioned in the latest assistant response
  const matchedProducts = useMemo(() => {
    const text = lastAI;

    return products.filter(
      product => text.includes(product.name)
    );
  }, [lastAI, products]);

  return (
    <>
      {/* Floating AI button */}
      <button
        className="ai-fab"
        onClick={() => setOpen(value => !value)}
        aria-label="Open StepStyle AI assistant"
      >
        <i
          className={`bi ${
            open ? 'bi-x-lg' : 'bi-stars'
          }`}
        />

        {!open && <span>AI help</span>}
      </button>

      {/* AI chat panel */}
      {open && (
        <section
          className="ai-panel"
          aria-label="StepStyle AI assistant"
        >
          {/* Header */}
          <header className="ai-head">
            <div>
              <strong>
                <i className="bi bi-stars me-2" />
                StepStyle Assistant
              </strong>

              <small>
                Shopping help · instant answers
              </small>
            </div>

            <button
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
            >
              <i className="bi bi-x-lg" />
            </button>
          </header>

          {/* Chat messages */}
          <div className="ai-messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`ai-bubble ${message.from}`}
              >
                {message.text}
              </div>
            ))}
          </div>

          {/* Matching products */}
          {hasMatches && (
            <div className="ai-match-list">
              {matchedProducts.slice(0, 4).map(product => (
                <button
                  key={product.id}
                  onClick={() => {
                    setOpen(false);
                    nav(`/product/${product.id}`);
                  }}
                >
                  <span>{product.name}</span>

                  <strong>
                    {money(product.price)}
                  </strong>
                </button>
              ))}
            </div>
          )}

          {/* Suggested questions */}
          <div className="ai-suggestions">
            <button
              onClick={() =>
                send('Sports shoes under 3000 size 8')
              }
            >
              Sports under ₹3,000
            </button>

            <button
              onClick={() => send('Show formal shoes')}
            >
              Formal shoes
            </button>
          </div>

          {/* Message input */}
          <form
            className="ai-input"
            onSubmit={e => {
              e.preventDefault();
              send(query);
            }}
          >
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Ask about shoes, size, budget…"
            />

            <button
              type="submit"
              aria-label="Send message"
            >
              <i className="bi bi-send-fill" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
