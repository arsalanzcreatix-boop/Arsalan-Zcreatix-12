import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { formatPKR, INFO_DOCUMENTS } from '../data/catalog';
import { ConfirmedOrder } from './CartDrawer';

interface InfoModalProps {
  docId: string | null;
  orders: ConfirmedOrder[];
  userEmail: string | null;
  onLogin: (email: string) => void;
  onLogout: () => void;
  onClose: () => void;
}

export function InfoModal({ docId, orders, userEmail, onLogin, onLogout, onClose }: InfoModalProps) {
  const [emailInput, setEmailInput] = useState('');

  useEffect(() => {
    if (!docId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [docId, onClose]);

  if (!docId) return null;

  const isAccount = docId === 'account';
  const doc = INFO_DOCUMENTS[docId];

  const handleAccountSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    onLogin(emailInput.trim());
    setEmailInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
    >
      <div
        className="w-full max-w-xl max-h-[85vh] overflow-y-auto bg-[#F9F8F6] border border-[#E4E0D8] rounded-xl p-6 md:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white border border-[#E4E0D8] flex items-center justify-center text-[#181A17] hover:bg-[#F1EFEA] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {isAccount ? (
          <div className="space-y-6">
            <div>
              <p className="text-xs text-[#5A5F58] mb-1">Customer Account</p>
              <h2 id="info-modal-title" className="font-display text-3xl font-semibold text-[#181A17]">
                {userEmail ? 'Welcome Back' : 'Log in'}
              </h2>
            </div>

            {userEmail ? (
              <div className="space-y-5">
                <div className="p-4 bg-white border border-[#E4E0D8] rounded-lg flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#5A5F58]">Signed in as</p>
                    <p className="text-sm font-medium text-[#181A17]">{userEmail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="px-3.5 py-1.5 text-xs font-medium border border-[#DCD6CA] rounded-md text-[#181A17] hover:bg-[#F1EFEA]"
                  >
                    Sign Out
                  </button>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#181A17] mb-3">Recent Orders ({orders.length})</h3>
                  {orders.length === 0 ? (
                    <p className="text-xs text-[#5A5F58]">No orders placed in this session yet.</p>
                  ) : (
                    <div className="space-y-2.5">
                      {orders.map((order) => (
                        <div
                          key={order.orderNumber}
                          className="p-3.5 bg-white border border-[#E4E0D8] rounded-lg flex items-center justify-between text-xs"
                        >
                          <div>
                            <p className="font-semibold text-[#181A17]">
                              Order #{order.orderNumber} · {order.createdAt}
                            </p>
                            <p className="text-[#5A5F58] mt-0.5">
                              {order.itemsCount} {order.itemsCount === 1 ? 'item' : 'items'} · {order.city} ({order.paymentMethod})
                            </p>
                          </div>
                          <span className="font-semibold text-[#1E4231] tabular-nums">{formatPKR(order.total)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleAccountSubmit} className="space-y-4">
                <p className="text-sm text-[#5A5F58]">
                  Enter your email to view saved Cash on Delivery orders and reorder your hair care staples.
                </p>
                <div>
                  <label htmlFor="acc-email" className="block text-xs font-medium text-[#383B35] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="acc-email"
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-10 px-3 text-sm bg-white border border-[#DCD6CA] rounded-lg focus:outline-none focus:border-[#1E4231]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-medium text-white bg-[#1E4231] rounded-lg hover:bg-[#163325] transition-colors"
                >
                  Continue
                </button>
              </form>
            )}
          </div>
        ) : doc ? (
          <div className="space-y-5">
            <div>
              <p className="text-xs text-[#5A5F58] mb-1">The Nature&apos;s Store</p>
              <h2 id="info-modal-title" className="font-display text-3xl font-semibold text-[#181A17]">
                {doc.title}
              </h2>
              <p className="text-sm text-[#5A5F58] mt-1">{doc.subtitle}</p>
            </div>
            <div className="space-y-4 pt-4 border-t border-[#E4E0D8]">
              {doc.sections.map((sec) => (
                <div key={sec.heading}>
                  <h3 className="text-sm font-semibold text-[#181A17] mb-1">{sec.heading}</h3>
                  <p className="text-sm leading-relaxed text-[#383B35]">{sec.body}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
