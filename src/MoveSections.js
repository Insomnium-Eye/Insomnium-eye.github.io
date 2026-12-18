// MoveSections.js - the "Attacks" and "Spells" sections of a character modal (see characterData.js).
import React from 'react';
import { characterData, sharedSpells } from './characterData';

const itemStyle = { marginBottom: '10px', lineHeight: 1.4 };
const metaStyle = { fontSize: '0.8rem', color: '#aaa', marginLeft: '6px' };
const devTagStyle = {
    fontSize: '0.7rem', color: '#ffcc66', border: '1px solid #ffcc66', borderRadius: '4px',
    padding: '0 4px', marginLeft: '6px', whiteSpace: 'nowrap',
};

export function MoveList({ moves, metaKey }) {
    return (
        <ul style={{ listStyle: 'none', paddingLeft: 0, margin: 0 }}>
            {moves.map(move => (
                <li key={move.name} style={itemStyle}>
                    <strong>{move.name}</strong>
                    {move[metaKey] && <span style={metaStyle}>{move[metaKey]}</span>}
                    {move.inDevelopment && <span style={devTagStyle}>In development</span>}
                    <br />
                    <span style={{ fontSize: '0.9rem', color: '#ddd' }}>{move.desc}</span>
                </li>
            ))}
        </ul>
    );
}

function MoveSections({ characterClass }) {
    const data = characterData[characterClass];
    if (!data) return null;
    return (
        <>
            <section>
                <h2>Attacks</h2>
                <p style={{ fontSize: '0.85rem', color: '#aaa' }}>Free, always-available strikes from their race and starting weapons. "Specialist" attacks need training with that weapon type.</p>
                <MoveList moves={data.attacks} metaKey="source" />
            </section>
            <section>
                <h2>Spells</h2>
                <h3>{characterClass} Spells</h3>
                <MoveList moves={data.spells} metaKey="cost" />
                <h3>Shared Spells</h3>
                <p style={{ fontSize: '0.85rem', color: '#aaa' }}>Available to every Elite Summoner, whatever their class.</p>
                <MoveList moves={sharedSpells} metaKey="cost" />
            </section>
        </>
    );
}

export default MoveSections;
