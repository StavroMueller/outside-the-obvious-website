import React from "react";
import { Link } from "react-router-dom";
import PoemCanvas from "../components/PoemCanvas";
import printRoomItems from "../data/printRoom";
import merchShopUrl from "../data/merch";

const PrintRoom = () => {
  return (
    <div className="gallery-page">
      <header className="gallery-header">
        <h1 className="gallery-title">the print room</h1>
        <PoemCanvas
          size="small"
          poem="take one home(it was you anyway)"
          scatterIntensity={0.2}
        />
        <p className="gallery-subtitle">
          if you were at a show i photographed, find that show below and buy prints or downloads.
        </p>
      </header>

      <div className="print-room-grid">
        {printRoomItems.map((item) => (
          <div className="print-room-item" key={item.id}>
            <h2 className="print-room-title">{item.title}</h2>
            <p className="print-room-meta">
              {item.date}, {item.location}
            </p>
            <p className="print-room-description">{item.description}</p>
            {item.galleryUrl ? (
              <a
                href={item.galleryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button"
              >
                view & buy photos
              </a>
            ) : (
              <p className="print-room-coming-soon">
                photographs from this show are not in the print room yet, so{' '}
                <Link to="/contact" className="print-room-inquire-link">
                  write to me
                </Link>{' '}
                to ask about prints.
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="print-room-grid">
        <div className="print-room-item">
          <h2 className="print-room-title">merch</h2>
          <p className="print-room-description">
            my photographs, printed on shirts and hats
          </p>
          {merchShopUrl ? (
            <a
              href={merchShopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
            >
              visit the merch shop
            </a>
          ) : (
            <p className="print-room-coming-soon">
              the merch shop is not open yet, so{' '}
              <Link to="/contact" className="print-room-inquire-link">
                write to me
              </Link>{' '}
              to ask about shirts and hats.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PrintRoom;
