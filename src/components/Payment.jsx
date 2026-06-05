import { useState } from 'react';
import './Payment.css';

function Payment({ amount, serviceType, onPaymentSuccess, onCancel }) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardData, setCardData] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
  });
  const [upiData, setUpiData] = useState({
    upiId: '',
  });
  const [netBankingData, setNetBankingData] = useState({
    bankName: '',
    accountNumber: '',
    ifscCode: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleCardInputChange = (field, value) => {
    setCardData(prev => ({ ...prev, [field]: value }));
  };

  const handleUpiInputChange = (field, value) => {
    setUpiData(prev => ({ ...prev, [field]: value }));
  };

  const handleNetBankingInputChange = (field, value) => {
    setNetBankingData(prev => ({ ...prev, [field]: value }));
  };

  const formatCardNumber = (value) => {
    // Remove spaces and limit to 16 digits
    const cleaned = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const match = cleaned.match(/\d{1,4}/g);
    return match ? match.join(' ').substr(0, 19) : '';
  };

  const formatExpiryDate = (value) => {
    // Format MM/YY
    const cleaned = value.replace(/\D+/g, '');
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
    }
    return cleaned;
  };

  const validateCardData = () => {
    if (!cardData.cardNumber || cardData.cardNumber.replace(/\s/g, '').length !== 16) {
      return 'Please enter a valid 16-digit card number';
    }
    if (!cardData.expiryDate || cardData.expiryDate.length !== 5) {
      return 'Please enter a valid expiry date (MM/YY)';
    }
    if (!cardData.cvv || cardData.cvv.length < 3) {
      return 'Please enter a valid CVV';
    }
    if (!cardData.cardholderName.trim()) {
      return 'Please enter the cardholder name';
    }
    return null;
  };

  const validateUpiData = () => {
    if (!upiData.upiId || !upiData.upiId.includes('@')) {
      return 'Please enter a valid UPI ID';
    }
    return null;
  };

  const validateNetBankingData = () => {
    if (!netBankingData.bankName.trim()) {
      return 'Please select a bank';
    }
    if (!netBankingData.accountNumber || netBankingData.accountNumber.length < 10) {
      return 'Please enter a valid account number';
    }
    if (!netBankingData.ifscCode || netBankingData.ifscCode.length !== 11) {
      return 'Please enter a valid IFSC code';
    }
    return null;
  };

  const handlePayment = async () => {
    setError('');

    let validationError = null;
    if (paymentMethod === 'card') {
      validationError = validateCardData();
    } else if (paymentMethod === 'upi') {
      validationError = validateUpiData();
    } else if (paymentMethod === 'netbanking') {
      validationError = validateNetBankingData();
    }
    // Cash payment doesn't require validation

    if (validationError) {
      setError(validationError);
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    try {
      await new Promise(resolve => setTimeout(resolve, paymentMethod === 'cash' ? 1000 : 3000)); // Cash is faster

      // Mock payment success
      const paymentData = {
        id: 'PAY_' + Date.now(),
        amount,
        serviceType,
        paymentMethod,
        timestamp: new Date().toISOString(),
        status: 'success',
      };

      onPaymentSuccess(paymentData);
    } catch (err) {
      setError('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="payment-overlay">
      <div className="payment-modal">
        <div className="payment-header">
          <h2>Complete Payment</h2>
          <button className="close-btn" onClick={onCancel}>×</button>
        </div>

        <div className="payment-summary">
          <div className="summary-item">
            <span className="summary-label">Service:</span>
            <span className="summary-value">{serviceType}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Amount:</span>
            <span className="summary-value total">₹{amount}</span>
          </div>
        </div>

        <div className="payment-methods">
          <h3>Select Payment Method</h3>

          <div className="method-tabs">
            <button
              className={`method-tab ${paymentMethod === 'card' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('card')}
            >
              💳 Credit/Debit Card
            </button>
            <button
              className={`method-tab ${paymentMethod === 'upi' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('upi')}
            >
              📱 UPI
            </button>
            <button
              className={`method-tab ${paymentMethod === 'netbanking' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('netbanking')}
            >
              🏦 Net Banking
            </button>
            <button
              className={`method-tab ${paymentMethod === 'cash' ? 'active' : ''}`}
              onClick={() => setPaymentMethod('cash')}
            >
              💵 Cash on Service
            </button>
          </div>

          {error && <div className="payment-error">{error}</div>}

          {paymentMethod === 'card' && (
            <div className="payment-form">
              <div className="form-group">
                <label>Card Number</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={cardData.cardNumber}
                  onChange={(e) => handleCardInputChange('cardNumber', formatCardNumber(e.target.value))}
                  maxLength="19"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={cardData.expiryDate}
                    onChange={(e) => handleCardInputChange('expiryDate', formatExpiryDate(e.target.value))}
                    maxLength="5"
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="text"
                    placeholder="123"
                    value={cardData.cvv}
                    onChange={(e) => handleCardInputChange('cvv', e.target.value.replace(/\D/g, '').substring(0, 4))}
                    maxLength="4"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Cardholder Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={cardData.cardholderName}
                  onChange={(e) => handleCardInputChange('cardholderName', e.target.value)}
                />
              </div>
            </div>
          )}

          {paymentMethod === 'upi' && (
            <div className="payment-form">
              <div className="form-group">
                <label>UPI ID</label>
                <input
                  type="text"
                  placeholder="yourname@upi"
                  value={upiData.upiId}
                  onChange={(e) => handleUpiInputChange('upiId', e.target.value)}
                />
              </div>
              <div className="upi-apps">
                <p>Pay using:</p>
                <div className="app-icons">
                  <span className="app-icon">📱 PhonePe</span>
                  <span className="app-icon">💰 Paytm</span>
                  <span className="app-icon">🏦 GPay</span>
                  <span className="app-icon">💙 BHIM</span>
                </div>
              </div>
            </div>
          )}

          {paymentMethod === 'netbanking' && (
            <div className="payment-form">
              <div className="form-group">
                <label>Select Bank</label>
                <select
                  value={netBankingData.bankName}
                  onChange={(e) => handleNetBankingInputChange('bankName', e.target.value)}
                >
                  <option value="">Choose your bank</option>
                  <option value="sbi">State Bank of India</option>
                  <option value="hdfc">HDFC Bank</option>
                  <option value="icici">ICICI Bank</option>
                  <option value="axis">Axis Bank</option>
                  <option value="pnb">Punjab National Bank</option>
                  <option value="kotak">Kotak Mahindra Bank</option>
                </select>
              </div>

              <div className="form-group">
                <label>Account Number</label>
                <input
                  type="text"
                  placeholder="Enter account number"
                  value={netBankingData.accountNumber}
                  onChange={(e) => handleNetBankingInputChange('accountNumber', e.target.value.replace(/\D/g, ''))}
                />
              </div>

              <div className="form-group">
                <label>IFSC Code</label>
                <input
                  type="text"
                  placeholder="Enter IFSC code"
                  value={netBankingData.ifscCode}
                  onChange={(e) => handleNetBankingInputChange('ifscCode', e.target.value.toUpperCase())}
                  maxLength="11"
                />
              </div>
            </div>
          )}

          {paymentMethod === 'cash' && (
            <div className="payment-form">
              <div className="cash-info">
                <div className="cash-icon">💵</div>
                <h4>Pay Cash on Service</h4>
                <p>You can pay the technician directly when they arrive at your location. No advance payment required.</p>
                <div className="cash-benefits">
                  <div className="benefit-item">
                    <span className="benefit-icon">✅</span>
                    <span>Pay only after service completion</span>
                  </div>
                  <div className="benefit-item">
                    <span className="benefit-icon">🔒</span>
                    <span>100% secure and transparent</span>
                  </div>
                  <div className="benefit-item">
                    <span className="benefit-icon">📱</span>
                    <span>Get digital receipt after payment</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="payment-actions">
          <button
            className="pay-btn"
            onClick={handlePayment}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <span className="spinner"></span>
                Processing...
              </>
            ) : (
              `Pay ₹${amount}`
            )}
          </button>
          <button
            className="cancel-btn"
            onClick={onCancel}
            disabled={isProcessing}
          >
            Cancel
          </button>
        </div>

        <div className="payment-security">
          <div className="security-badges">
            <span className="badge">🔒 SSL Secured</span>
            <span className="badge">🛡️ PCI Compliant</span>
            <span className="badge">✅ Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;