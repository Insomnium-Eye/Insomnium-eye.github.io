// SummonModal.js - a summon creature's card art, sprite, stats and attacks (see characterData.js).
import React from 'react';
import Modal from './Modal';
import { summonData } from './characterData';
import { MoveList } from './MoveSections';

function SummonModal({ name, cardArt, sprite, onClose }) {
    const data = summonData[name];
    if (!data) return null;
    return (
        <Modal isOpen={true} onClose={onClose}>
            <div className="character-modal">
                <div className="image-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center', alignItems: 'flex-end' }}>
                    <div style={{ textAlign: 'center', maxWidth: '260px' }}>
                        <img src={cardArt} alt={`${name} card art`} style={{ borderRadius: '8px', maxHeight: '360px' }} />
                        <span style={{ fontSize: '0.8rem', color: '#ccc' }}>Summon card</span>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <img src={sprite} alt={`${name} sprite`} style={{ imageRendering: 'pixelated', height: '140px' }} />
                        <span style={{ fontSize: '0.8rem', color: '#ccc' }}>Battlefield sprite</span>
                    </div>
                </div>
                <div className="info-container">
                    <h1>{name}</h1>
                    <p><strong>Type:</strong> {data.type}</p>
                    <p><strong>Summon cost:</strong> {data.cost}</p>
                    <p>{data.desc}</p>
                    <p style={{ fontSize: '0.9rem' }}>
                        {Object.entries(data.stats).map(([stat, value]) => (
                            <span key={stat} style={{ marginRight: '12px', whiteSpace: 'nowrap' }}><strong>{stat}</strong> {value}</span>
                        ))}
                    </p>
                    <section>
                        <h2>Attacks</h2>
                        <p style={{ fontSize: '0.85rem', color: '#aaa' }}>Summons don't carry weapons or cards - they fight with their species' own attacks.</p>
                        <MoveList moves={data.attacks} />
                    </section>
                    {data.abilities && (
                        <section>
                            <h2>Abilities &amp; Traits</h2>
                            <MoveList moves={data.abilities} />
                        </section>
                    )}
                </div>
            </div>
        </Modal>
    );
}

export default SummonModal;
