import React from 'react';
import './Vlogs.css';

const VLOGS = [
  {
    id: 'eeYlE-nDumA',
    title: 'SCW Episode 4',
    description: 'Join us for another episode of SCW as we explore the creative process.',
    views: '2.3K',
  },
  {
    id: 'nEZYRloWi4Y',
    title: 'Detty December Edition',
    description: 'Detty December is in full effect and SCW Episode 11 takes you right into the madness!',
    views: '1.8K',
  },
  {
    id: 'l1uImskjLwY',
    title: 'SCW Episode 6',
    description: 'Running it back with another episode filled with creative energy and behind-the-scenes moments.',
    views: '1.5K',
  },
];

export default function Vlogs() {
  return (
    <div className="vlogs-page">
      {/* Header Section */}
      <section className="vlogs-header py-5">
        <div className="container">
          <span className="section-eyebrow">Watch</span>
          <h1 className="bebas section-title mb-4">
            LATEST <span className="outline">VLOGS</span>
          </h1>
          <p className="text-muted">
            Follow our journey as we create, explore, and share stories from the SCW collective.
          </p>
        </div>
      </section>

      {/* Vlogs Grid */}
      <section className="vlogs-grid py-5">
        <div className="container">
          <div className="row g-4">
            {VLOGS.map((vlog) => (
              <div key={vlog.id} className="col-md-4">
                <div className="vlog-card card-hover">
                  <div className="vlog-video img-hover">
                    <iframe
                      width="100%"
                      height="300"
                      src={`https://www.youtube.com/embed/${vlog.id}`}
                      title={vlog.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="rounded"
                    ></iframe>
                  </div>
                  <div className="p-3">
                    <h5 className="bebas mb-2">{vlog.title}</h5>
                    <p className="text-muted small mb-3">{vlog.description}</p>
                    <p className="text-muted small">
                      <i className="bi bi-eye"></i> {vlog.views} views
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="vlogs-cta py-5 bg-dark">
        <div className="container text-center">
          <h2 className="bebas mb-4">Subscribe to Our Channel</h2>
          <p className="text-muted mb-4">
            Don't miss out on new episodes, behind-the-scenes content, and exclusive drops.
          </p>
          <a
            href="https://www.youtube.com/@MadebySCW"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Subscribe Now
          </a>
        </div>
      </section>
    </div>
  );
}
