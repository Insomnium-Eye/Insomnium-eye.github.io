// characterData.js - attacks and spells shown in each character's modal.
// Pulled from the game's own data (RaceAttacks, WeaponCatalog, SpellCatalog, SummonCatalog).
// `inDevelopment: true` marks a spell that exists in the game but hasn't been fully play-tested yet.

// Spells every Elite Summoner can learn, whatever their class.
export const sharedSpells = [
    { name: 'Meditate', cost: '1 AP · 3 MP', desc: 'Enter a meditative state: each turn, gain a stack of RES/DEF/INT/ACC/STR (up to 3). A heavy hit interrupts it; cast again to end it early and lock in the bonus for 3 more turns.' },
    { name: 'Forced Sleep', cost: '1 AP · 4 MP', desc: 'Fall into a Deep Sleep: immobilized, but heal 20% of max HP at the start of every turn while asleep.' },
    { name: 'Conjure Potions', cost: '1 AP · 5 MP', desc: 'Conjures a minor HP, MP and AP potion straight into your inventory.' },
    { name: 'Bandage Wound', cost: '1 AP · 2 MP', desc: 'Simple field first-aid: heals 8 HP and cures Bleeding.' },
    { name: 'Second Wind', cost: '1 AP · 3 MP', desc: 'A burst of adrenaline: gain 2 AP on your next turn.' },
    { name: 'Brace', cost: '1 AP · 2 MP', desc: '+4 DEF and +4 RES for 1 turn. No shield required, just instinct.' },
    { name: 'Rally Cry', cost: '1 AP · 3 MP', desc: 'Every adjacent ally gains +STR and +ACC for 2 turns.' },
    { name: 'Steady Hands', cost: '1 AP · 2 MP', desc: '+Accuracy for 2 turns. Safer than Meditate, but far less potent.' },
];

export const characterData = {
    Sorcerer: {
        attacks: [
            { name: 'Swipe', source: 'Vectium (race)', desc: 'A precise claw strike - far more reliable than a bite and quicker to find a vital spot, though it draws less blood.' },
            { name: 'Whack', source: 'Willow Wand', desc: "A quick rap with the wand's tip - barely stings, but reliably lands." },
            { name: 'Arcane Missile', source: 'Willow Wand (specialist)', desc: 'A bolt of raw arcane energy that occasionally surges for extra damage.' },
            { name: 'Bonk', source: 'Rhinewood Staff', desc: 'A clumsy overhead whack with the staff - low accuracy, low damage, but it can rattle the target.' },
            { name: 'Frost Blast', source: 'Rhinewood Staff (specialist)', desc: 'A cone of biting frost - low damage, but enough to chill and slow anything it touches.' },
            { name: 'Stab', source: 'Dagger', desc: 'A quick, precise thrust - a hit from behind is a guaranteed critical.' },
        ],
        spells: [
            { name: 'Arcane Bolt', cost: '1 AP · 2 MP', desc: 'Deals arcane damage to a target within 5 tiles.' },
            { name: 'Mana Shield', cost: '1 AP · 5 MP', desc: 'Incoming damage drains your MP instead of your HP until you drop it or run dry.' },
            { name: 'Blink', cost: '1 AP · 3 MP', desc: 'Teleport up to 3 tiles in an instant.' },
            { name: 'Flame Burst', cost: '1 AP · 4 MP', desc: 'A ring of fire around the caster: low fire damage, a strong chance to Burn, and the grass around you goes up in flames.' },
            { name: 'Ice Spike', cost: '1 AP · 3 MP', desc: 'Frost and Sharp damage in one spike, with a good chance of Frostbite and a small chance to cause Bleeding.' },
            { name: 'Chain Lightning', cost: '1 AP · 5 MP', desc: 'Electric damage that jumps 3-5 times between nearby units - allies included.' },
            { name: 'Enchant Weapon', cost: '1 AP · 4 MP', desc: "Enchants a weapon so its physical hits also deal arcane damage that scales with the caster's INT." },
            { name: 'Fireball', cost: '1 AP · 6 MP', desc: 'Channel for 3 turns, then launch a slow fireball that explodes in a wide area, burning everything and leaving flames behind.' },
            { name: 'Frost Nova', cost: '1 AP · 4 MP', desc: 'A wave of frost 4 tiles around the caster that slows and dulls every unit it touches.' },
            { name: 'Arcane Shield', cost: '1 AP · 3 MP', desc: 'A ward of arcane force around yourself or an ally that absorbs damage before it reaches their HP.' },
            { name: 'Stilled Tongue', cost: '1 AP · 3 MP', desc: 'Silence a target: no spells or abilities for 1-4 turns.' },
            { name: 'Teleport Strike', cost: '1 AP · 4 MP', desc: 'Teleport to an empty tile and blast everything next to where you land, with a chance to knock them down.' },
            { name: 'Mana Burn', cost: '1 AP · 3 MP', desc: "Ignite a target's mana: the more MP it has, the more it hurts." },
            { name: 'Arcane Barrage', cost: '1 AP · 3 MP', desc: 'Fire 3-5 small arcane bolts at one target - each one can crit, miss, or misfire onto a nearby tile.' },
            { name: 'Arcane Orb', cost: '1 AP · 7 MP', desc: 'Channel for 3 turns, then release a very slow orb that hits hard at its centre and hurls everyone away from the blast.' },
        ],
    },
    Warrior: {
        attacks: [
            { name: 'Bite', source: 'Lethios (race)', desc: "A vicious, hard-to-land bite - but when it connects, it's devastating and draws heavy blood." },
            { name: 'Sword Slash', source: 'One-Handed Iron Sword', desc: 'Slashes with the blade - a small chance to crit for 3x damage, and a small chance to draw blood.' },
            { name: 'Sword Pierce', source: 'One-Handed Iron Sword', desc: 'A forward thrust that advances the attacker a tile and punishes a Guarding target.' },
            { name: 'Sword Spin', source: 'One-Handed Iron Sword (specialist)', desc: 'Spins the sword in a full circle, striking everything adjacent at once.' },
            { name: 'Shield Bash', source: 'Iron Shield (specialist)', desc: "A shove with the shield's edge that reliably staggers the target for a full turn." },
            { name: 'Stab', source: 'Dagger', desc: 'A quick, precise thrust - a hit from behind is a guaranteed critical.' },
        ],
        spells: [
            { name: 'Taunt', cost: '1 AP · 2 MP', desc: 'Every enemy within 3 tiles becomes far more aggressive toward the warrior.', inDevelopment: true },
            { name: 'Bodyguard', cost: '1 AP · 3 MP', desc: 'For 1 turn, damage aimed at nearby allies is redirected onto the warrior.', inDevelopment: true },
            { name: 'Rage', cost: '1 AP · 3 MP', desc: 'For 3 turns, every hit you take grants +2 damage and +2 DEF.', inDevelopment: true },
            { name: 'Mighty Slash', cost: '1 AP · 3 MP', desc: "150% of your equipped weapon's normal damage.", inDevelopment: true },
            { name: 'Summon Blade', cost: '1 AP · 4 MP', desc: 'Conjures a spectral blade into your hand for the rest of the encounter.', inDevelopment: true },
            { name: 'Summon Shield', cost: '1 AP · 4 MP', desc: 'Conjures a spectral shield that strengthens your Guard.', inDevelopment: true },
            { name: 'Conjure Armor', cost: '1 AP · 5 MP', desc: 'A temporary set of magical armor: +DEF/+RES for 3 turns.', inDevelopment: true },
            { name: 'Shield Wall', cost: '1 AP · 3 MP', desc: 'Every adjacent ally gains +DEF for 2 turns.', inDevelopment: true },
            { name: 'Whirlwind', cost: '1 AP · 3 MP', desc: 'Spin with weapon extended, striking every adjacent enemy at once.', inDevelopment: true },
            { name: 'Execute', cost: '1 AP · 3 MP', desc: 'A finishing blow - double damage against targets below 25% HP.', inDevelopment: true },
            { name: 'Charge', cost: '1 AP · 3 MP', desc: 'Charge across the battlefield and slam into a distant target.', inDevelopment: true },
            { name: 'Battle Cry', cost: '1 AP · 2 MP', desc: 'A roar that hardens resolve: +STR for 2 turns.', inDevelopment: true },
            { name: 'Counter Stance', cost: '1 AP · 3 MP', desc: 'The first hit you take this turn is partly reflected back at the attacker.', inDevelopment: true },
            { name: 'Disarm', cost: '1 AP · 2 MP', desc: "Knocks a target's weapon off-balance, lowering their damage and Accuracy for 2 turns.", inDevelopment: true },
            { name: 'Iron Will', cost: '1 AP · 2 MP', desc: '+RES for 3 turns, and resists Stun while active.', inDevelopment: true },
        ],
    },
    Cleric: {
        attacks: [
            { name: 'Punch', source: 'Human (race)', desc: 'A quick jab - very little behind it, but reliable, and a strong enough puncher can knock the target flat.' },
            { name: 'Mace Bash', source: 'Light Mace', desc: "A heavy strike - a Mace specialist turns it into something much more precise and dangerous." },
        ],
        spells: [
            { name: "Tez's Mercy", cost: '1 AP · 3 MP', desc: "A prayer to Tez, the god of light: restore 15% of the target's maximum HP." },
            { name: 'Clear Mind', cost: '1 AP · 2 MP', desc: "Reduce an enemy or neutral target's aggression toward the caster by 5. Fails if the target has no aggression." },
            { name: 'Minor Cleanse', cost: '1 AP · 1–5 MP', desc: "Purify the target of one affliction of your choice. Costs MP equal to the affliction's severity (Weak 1 to Severe 5)." },
            { name: 'Radiant Bolt', cost: '1 AP · 3 MP', desc: 'A disciplined beam of holy LIGHT damage.' },
            { name: 'Blessing of Light', cost: '1 AP · 4 MP', desc: "+5 DEF and +5 RES, and the target's weapon deals bonus light damage for 2 turns." },
            { name: 'Hallowed Ward', cost: '1 AP · 3 MP', desc: "Cast holy light on a tile up to 15 tiles away, revealing everything within 4 tiles of it to your team for 2 turns — fog lifted, invisible units exposed." },
            { name: "Tez's Vigil", cost: '1 AP · 2 MP', desc: "Stand in prayer over any unit within 3 tiles (yourself included): it gains 2 AP on its next turn." },
            { name: 'Dawnfire Smite', cost: '1 AP · 4 MP', desc: "Call a pillar of dawn light onto a tile: an enemy there takes LIGHT damage and is Blinded. The beam stands for 5 turns, searing enemies who pass through it and gently healing allies." },
            { name: 'Mercy Reach', cost: '1 AP · 3 MP', desc: 'Pull an ally within 5 tiles to your side and mend them slightly with LIGHT healing.' },
            { name: 'Dawn and Dusk', cost: '1 AP · 3 MP', desc: 'Bless an ally so LIGHT mends them at the start and end of each of their turns. Lasts 3 turns, then a coin flip each turn, up to 6.' },
            { name: 'Consecration', cost: '1 AP · 4 MP', desc: 'You and every ally within 3 tiles gain +5 DEF and +5 RES for 2 turns.' },
            { name: 'Guardian Step', cost: '1 AP · 3 MP', desc: 'Guard yourself or an ally within 2 tiles: they take 10% less damage from every source until their next turn.' },
            { name: 'Divine Rebuke', cost: '1 AP · 4 MP', desc: 'LIGHT damage that grows with the target\'s aggression toward you (and slightly with INT): barely a sting when calm, devastating at full fury.', inDevelopment: true },
            { name: 'Halo of Tez', cost: '1 AP · 4 MP', desc: 'Toggle a ring of LIGHT that mends you and every ally within 5 tiles each turn, for 1 MP a turn, until you end it.', inDevelopment: true },
            { name: 'Sanctified Strike', cost: '1 AP · 3 MP', desc: 'A righteous melee blow empowered by faith, dealing LIGHT damage.', inDevelopment: true },
            { name: 'Sunflare Touch', cost: '1 AP · 4 MP', desc: 'Heal an ally and scorch a nearby enemy with LIGHT damage in one touch.', inDevelopment: true },
        ],
    },
    Hunter: {
        attacks: [
            { name: 'Punch', source: 'Human (race)', desc: 'A quick jab - very little behind it, but reliable, and a strong enough puncher can knock the target flat.' },
            { name: 'Arrow Shot', source: 'Longbow', desc: 'A well-aimed arrow that can draw blood - most accurate at mid-range.' },
            { name: 'Bow Whack', source: 'Longbow', desc: "A quick smack with the bow's limb at point-blank range - no arrow required." },
            { name: 'Pistol Shot', source: 'Flintlock Pistol', desc: 'A loud shot that can stagger, with a real chance to critically wound.' },
            { name: 'Stab', source: 'Dagger', desc: 'A quick, precise thrust - a hit from behind is a guaranteed critical.' },
            { name: 'Throw Dagger', source: 'Dagger (specialist)', desc: "Hurls the dagger at a target up to 8 tiles away - harder to land the further it's thrown." },
        ],
        spells: [
            { name: 'Place Trap', cost: '1 AP · 3 MP', desc: 'A hidden Bearat Trap that bites whoever steps on it - friend or foe.' },
            { name: 'Tame Beast', cost: '1 AP · 5 MP', desc: "Tame a neutral beast of the hunter's level or lower." },
            { name: 'Eagle Eye', cost: '1 AP · 2 MP', desc: "A hawk's precision: +10 Accuracy for 3 turns." },
            { name: 'Multi-Shot', cost: '1 AP · 3 MP', desc: 'Fires 3 arrows, divided among the nearest enemies.' },
            { name: 'Piercing Shot', cost: '1 AP · 3 MP', desc: 'An arrow that punches through the target and anyone lined up behind them.' },
            { name: 'Explosive Trap', cost: '1 AP · 4 MP', desc: 'A hidden trap that blasts the triggering unit and everyone next to it with fire.' },
            { name: 'Camouflage', cost: '1 AP · 2 MP', desc: "Blend in: enemies can't see you unless they're within 3 tiles." },
            { name: "Hunter's Mark", cost: '1 AP · 2 MP', desc: 'The marked target takes +15% damage from all sources for 3 turns.' },
            { name: 'Disengage', cost: '1 AP · 2 MP', desc: 'Leap backward out of melee range.' },
            { name: 'Beast Bond', cost: '1 AP · 3 MP', desc: 'Your tamed beast gains +4 STR and +4 Speed for 3 turns.' },
            { name: 'Arrow Rain', cost: '1 AP · 4 MP', desc: 'A volley of arrows rains down over a target area.' },
            { name: 'Poison Shot', cost: '1 AP · 2 MP', desc: 'A coated arrowhead that leaves a lingering Poison.' },
            { name: 'Net Shot', cost: '1 AP · 2 MP', desc: 'A weighted net with a strong chance to root the target in place.' },
            { name: 'Track', cost: '1 AP · 2 MP', desc: 'Sense enemies from further away for 3 turns.' },
            { name: 'Vital Shot', cost: '1 AP · 3 MP', desc: 'Your next attack cannot miss and is a guaranteed critical hit.' },
        ],
    },
};

export const summonData = {
    'Dusk Roachlin': {
        type: 'Roachlin',
        cost: '5 MP',
        desc: 'A light-blind cave dweller that swarms prey in numbers, striking from darkness.',
        stats: { HP: 12, STR: 9, INT: 3, DEF: 6, RES: 4, ACC: 7, EVA: 6, SPD: 9 },
        attacks: [
            { name: 'Claw Crush', desc: 'A crushing clawed strike aimed to wound.' },
            { name: 'Leap', desc: 'Wings hidden along its back unfurl - not for flight, just for distance - as it pounces up to 3 tiles. If its target is weaker than it, the Roachlin lands on top of them: the target is Knocked Down and Pinned beneath it.' },
            { name: 'Syphon', desc: "Only while Pinning a target. A sharp proboscis, driven deep - drains the pinned unit's HP to heal itself, and grants Syphon Vigor (+3 STR, +6 Max HP, +3 DEF for 2 turns, stacking). Once it has syphoned, it must release its prey." },
        ],
    },
    'Aetherfluff Beetle': {
        type: 'Beast',
        cost: '1 MP',
        desc: 'A gentle, grass-eating little beetle that floats in a haze of mana. It can barely fight, but every caster wants one nearby.',
        stats: { HP: 10, STR: 0, INT: 2, DEF: 4, RES: 4, ACC: 5, EVA: 8, SPD: 5 },
        attacks: [
            { name: 'Nudge', desc: "A harmless little bump - this creature isn't built to fight." },
        ],
        abilities: [
            { name: 'Mana Aura', desc: "At the start of every other unit's turn, restores 5 MP to every unit within 4 tiles - friend or foe." },
            { name: 'Consume Grass', desc: 'While standing on grass, it can eat the grass beneath it, leaving a pinch of Mana Powder behind.' },
            { name: 'Mana Powder', desc: 'A fine, faintly shimmering dust ground from consumed grass. Any unit that can carry items can pick it up and use it to restore 10 MP.' },
        ],
    },
};
