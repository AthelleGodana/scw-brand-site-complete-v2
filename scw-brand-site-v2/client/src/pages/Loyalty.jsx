import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Loyalty.css';

const TIERS = [
  {
    name: 'Bronze',
    color: 'var(--bronze)',
    minPoints: 0,
    maxPoints: 499,
    benefits: [
      '1 point per Ksh spent',
      'Birthday discount',
      'Early access to new drops',
      'Exclusive member badge',
    ],
  },
  {
    name: 'Silver',
    color: 'var(--silver)',
    minPoints: 500,
    maxPoints: 1499,
    benefits: [
      '1.5 points per Ksh spent',
      '10% loyalty discount',
      'Free shipping on orders',
      'Exclusive merchandise',
      'Priority customer support',
    ],
  },
  {
    name: 'Gold',
    color: 'var(--gold)',
    minPoints: 1500,
    maxPoints: Infinity,
    benefits: [
      '2 points per Ksh spent',
      '20% loyalty discount',
      'Free shipping always',
      'VIP event invitations',
      'Exclusive Gold merchandise',
      'Personal shopping assistant',
    ],
  },
];

export default function Loyalty() {
  const { user } = useAuth();

  const getCurrentTier = () => {
    if (!user) return TIERS[0];
    return TIERS.find(tier => user.loyaltyPoints >= tier.minPoints && user.loyaltyPoints <= tier.maxPoints) || TIERS[0];
  };

  const getNextTier = () => {
    if (!user) return TIERS[1];
    const currentTierIndex = TIERS.findIndex(tier => user.loyaltyPoints >= tier.minPoints && user.loyaltyPoints <= tier.maxPoints);
    return currentTierIndex < TIERS.length - 1 ? TIERS[currentTierIndex + 1] : null;
  };

  const currentTier = getCurrentTier();
  const nextTier = getNextTier();
  const pointsToNextTier = nextTier ? nextTier.minPoints - (user?.loyaltyPoints || 0) : 0;
  const progressPercentage = user ? Math.min((user.loyaltyPoints / (nextTier?.minPoints || 1500)) * 100, 100) : 0;

  return (
    <div className="loyalty-page">
      {/* Header */}
      <section className="loyalty-header py-5">
        <div className="container">
          <span className="section-eyebrow">Rewards Program</span>
          <h1 className="bebas section-title">
            LOYALTY <span className="outline">TIERS</span>
          </h1>
          <p className="text-muted">
            Join the SCW community and earn points on every purchase. Unlock exclusive rewards and benefits.
          </p>
        </div>
      </section>

      {/* User Status */}
      {user && (
        <section className="loyalty-status py-5 bg-dark">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6">
                <h3 className="bebas mb-3">Your Status</h3>
                <div className="tier-badge mb-4">
                  <span className="badge" style={{ backgroundColor: currentTier.color, fontSize: '1rem', padding: '0.5rem 1rem' }}>
                    {currentTier.name.toUpperCase()}
                  </span>
                </div>
                <p className="text-muted mb-3">
                  You have <strong className="text-danger">{user.loyaltyPoints || 0}</strong> loyalty points
                </p>
                {nextTier && (
                  <div>
                    <p className="text-muted small mb-2">
                      {pointsToNextTier} points to {nextTier.name}
                    </p>
                    <div className="progress" style={{ height: '8px' }}>
                      <div
                        className="progress-bar bg-danger"
                        role="progressbar"
                        style={{ width: `${progressPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
              <div className="col-md-6">
                <div className="tier-stats">
                  <div className="stat-box">
                    <h4 className="bebas text-danger">{user.loyaltyPoints || 0}</h4>
                    <p className="text-muted small">Total Points</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tiers Grid */}
      <section className="loyalty-tiers py-5">
        <div className="container">
          <div className="row g-4">
            {TIERS.map((tier, index) => (
              <div key={index} className="col-md-4">
                <div className={`tier-card card-hover ${user?.loyaltyTier === tier.name.toLowerCase() ? 'active' : ''}`}>
                  <div className="tier-header" style={{ borderTopColor: tier.color }}>
                    <h4 className="bebas" style={{ color: tier.color }}>
                      {tier.name}
                    </h4>
                    <p className="text-muted small">
                      {tier.minPoints.toLocaleString()} - {tier.maxPoints === Infinity ? '∞' : tier.maxPoints.toLocaleString()} points
                    </p>
                  </div>
                  <div className="tier-benefits p-4">
                    <h6 className="bebas text-uppercase mb-3">Benefits</h6>
                    <ul className="list-unstyled">
                      {tier.benefits.map((benefit, i) => (
                        <li key={i} className="mb-2 text-muted small">
                          <span className="text-danger me-2">✓</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {user?.loyaltyTier === tier.name.toLowerCase() && (
                    <div className="tier-active">
                      <span className="badge bg-danger">YOUR TIER</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works py-5 bg-dark">
        <div className="container">
          <h2 className="bebas mb-5">How It Works</h2>
          <div className="row g-4">
            <div className="col-md-3">
              <div className="step-box">
                <div className="step-number bebas">1</div>
                <h5 className="bebas mb-2">Sign Up</h5>
                <p className="text-muted small">Create your SCW account to start earning points.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="step-box">
                <div className="step-number bebas">2</div>
                <h5 className="bebas mb-2">Shop</h5>
                <p className="text-muted small">Earn 1 point for every Ksh spent on our merchandise.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="step-box">
                <div className="step-number bebas">3</div>
                <h5 className="bebas mb-2">Climb Tiers</h5>
                <p className="text-muted small">Reach higher tiers to unlock exclusive benefits.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="step-box">
                <div className="step-number bebas">4</div>
                <h5 className="bebas mb-2">Redeem</h5>
                <p className="text-muted small">Use your points for discounts and exclusive rewards.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
