import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import GridDemo from './images/GridDemo.PNG'; // Adjust path if needed
import A1 from './images/Arena1.PNG';
import A2 from './images/Arena2.PNG';
import A3 from './images/Arena3.PNG';
import SorcererSprite from './images/Sprites/SorcererSprite_1 copy.png';
import LethiosSprite from './images/Sprites/Lethios_Sprite_1.png';
import ClericSprite from './images/Sprites/Cleric Sprite_1 copy.png';
import HunterSprite from './images/Sprites/Hunter Sprite_1.png';
import RoachgoblinSprite from './images/Sprites/Roachgoblin_Sprite_1.png';
import ArcaneBoltCard from './images/CardArt/Spells/ArcaneBolt_CardArt.png';
import DuskRoachlinCard from './images/CardArt/Summons/DuskRoachlin_CardArt1.png';
import A4 from './images/Blog/09222026/CharacterSelect.png';
import A5 from './images/Blog/09222026/RNGMap.png';
import Attacks from './images/Blog/09222026/AttackMenu.png';
import Cards1 from './images/Blog/09222026/Spells1.png';
import Cards2 from './images/Blog/09222026/Spells2.png';
import Cards3 from './images/Blog/09222026/Spells3.png';
import ItemMenu from './images/Blog/10212026/ItemMenu.png';
import PortalShot from './images/Blog/10212026/Portal.png';
import BuffsShot from './images/Blog/10212026/Buffs.png';
import DamageShot from './images/Blog/10212026/Damage.png';
import AbilityPortal from './images/Blog/11032026/AbilityPortal.png';
import Aggro1 from './images/Blog/11032026/Aggro1.png';
import Aggro2 from './images/Blog/11032026/Aggro2.png';
import Grass from './images/Blog/11032026/Grass.png';
import OpenWorld from './images/Blog/11032026/OpenWorld.png';
import Cammo1 from './images/Blog/11262026/Cammo1.png';
import Cammo2 from './images/Blog/11262026/Cammo2.png';
import Cammo3 from './images/Blog/11262026/Cammo3.png';
import Cammo4 from './images/Blog/11262026/Cammo4.png';
import Hunter1 from './images/Blog/11262026/Hunter1.png';
import Hunter2 from './images/Blog/11262026/Hunter2.png';
import Hunter3 from './images/Blog/11262026/Hunter3.png';
import Hunter4 from './images/Blog/11262026/Hunter4.png';
import Beast1 from './images/Blog/11262026/Beast1.png';
import Beast2 from './images/Blog/11262026/Beast2.png';
import AetherfluffBeetleSprite from './images/Sprites/AetherfluffBeetleSprite_1.png';
import AetherBeetleCard from './images/CardArt/Summons/AetherBeetle_CardArt1.png';
import KnockbackDemo from './images/Blog/12172026/Knockback_Demo.mp4';
import ProjectileAnimation from './images/Blog/12172026/Projectile_Animation.mp4';
import Flames from './images/Blog/12172026/Flames.png';
import FrostNovaClip from './images/Blog/12172026/FrostNova.mp4';
import Tree1 from './images/Blog/12172026/Tree1.png';
import Tree2 from './images/Blog/12172026/Tree2.png';
import AggroLockShot from './images/Blog/12282026/Aggro1.png';
import DawnfireSmiteShot from './images/Blog/12282026/DawnfireSMite.png';



function Blog() {
    const blogPosts = [
        {
            date: '08/28/2025',
            content: (
                <>
                    <p>It has been some time, adventurer. I am pleased to announce our latest endeavor, <b>Sages of Ozvaram</b>.</p>
                    <p>This tactical RPG/RTS is set in a fantasy realm where humanity seeks its role on an alien planet shaped by numerous cataclysms and arcane conflicts.</p>
                    <p>Players can command various characters, each with unique spells and game mechanics. Initially featuring four core classes: Sorcerer, Warrior, Cleric, and Hunter. Participants may engage in combat, utilize a deck of cards for spells and summons, or strike directly with fists, claws, or weapons.</p>
                </>
            ),
        },
        {
            date: '08/30/2025',
            content: (
                <>
                    <h1>Overworld - Core Features</h1>
                    <p>Outside of combat, players can navigate freely across the game map, offering an immersive exploration experience.</p>
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        loading="lazy"
                        preload="metadata"
                        style={{ width: '100%', maxWidth: '600px', margin: '15px 0' }}
                    >
                        <source src="/clips/Demo1_compressed.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                    <p>Maps are constructed using a grid-based system. Currently, only flat, traversable tiles are implemented, with plans to introduce impassable terrain, hazard-inducing zones, and elevated platforms in upcoming updates.</p>
                    <img
                        src={GridDemo}
                        alt="10x10 flat grid map of Sages of Ozvaram overworld"
                        title="10x10 flat grid - dynamic"
                        loading="lazy"
                        style={{ width: '100%', maxWidth: '600px', margin: '15px 0' }}
                    />
                    <p>Distinguishing this game from others in its genre, the same maps serve dual purposes for both overworld exploration and battle engagements, ensuring a seamless transition between modes.</p>
                    <p>Engage with other units by approaching them directly. Their dialogue is dynamically generated, adapting based on player interactions for a personalized narrative experience.</p>
                    <p>Upcoming enhancements will focus on 'Battle Mode' instructions and graphic optimization.</p>
                </>
            ),
        },
        {
            date: '09/09/2025',
            content: (
                <>
                    <h1>Introducing the Arena Stage</h1>
                    <p>The Arena, the first official stage in <b>Sages of Ozvaram</b>, features a circular layout with a central wall, designed to test collision mechanics and provide strategic cover during battles.</p>
                    <p>Dynamic tile generation enhances replayability, with grass tiles spawning randomly on dirt tile locations each session, creating varied battle environments.</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', margin: '15px 0' }}>
                        <img
                            src={A1}
                            alt="Arena stage with central wall in Sages of Ozvaram"
                            title="Arena with central wall"
                            loading="lazy"
                            style={{ width: '100%', maxWidth: '300px' }}
                        />
                        <img
                            src={A2}
                            alt="Random grass tile generation in Arena stage"
                            title="Random grass tiles"
                            loading="lazy"
                            style={{ width: '100%', maxWidth: '300px' }}
                        />
                        <img
                            src={A3}
                            alt="Gameplay in Arena stage showing collision mechanics"
                            title="Collision mechanics"
                            loading="lazy"
                            style={{ width: '100%', maxWidth: '300px' }}
                        />
                    </div>
                    <p>Future updates will refine the Arena's mechanics and introduce additional stages to enrich the gameplay experience.</p>
                </>
            ),
        },
        {
            date: '05/31/2026',
            content: (
                <>
                    <h1>Artwork Update &mdash; Sprites &amp; Card Art</h1>

                    <h2>Unit Sprites</h2>
                    <p>Meet the four hero classes and one of the monsters you'll encounter in <b>Sages of Ozvaram</b>. Each unit is hand-crafted as a pixel sprite to fit the game's tactical grid.</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: '15px 0', alignItems: 'flex-end' }}>
                        {[
                            { src: SorcererSprite, label: 'Vectium Sorcerer' },
                            { src: LethiosSprite, label: 'Lethios Warrior' },
                            { src: ClericSprite, label: 'Human Cleric' },
                            { src: HunterSprite, label: 'Human Hunter' },
                            { src: RoachgoblinSprite, label: 'Dusk Roachlin' },
                        ].map(({ src, label }) => (
                            <div key={label} style={{ textAlign: 'center' }}>
                                <img
                                    src={src}
                                    alt={label + ' sprite'}
                                    title={label}
                                    loading="lazy"
                                    style={{ imageRendering: 'pixelated', height: '120px', display: 'block', margin: '0 auto' }}
                                />
                                <span style={{ fontSize: '0.8rem', color: '#ccc', marginTop: '6px', display: 'block' }}>{label}</span>
                            </div>
                        ))}
                    </div>

                    <h2>Spell Card Art</h2>
                    <p>Spells in <b>Sages of Ozvaram</b> work like trading cards &mdash; each spell is a card with its own unique artwork, ready to be played from your hand during battle.</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: '15px 0' }}>
                        {[
                            { src: ArcaneBoltCard, label: 'Arcane Bolt', desc: 'A mid-range spell for the Sorcerer.' },
                            { src: DuskRoachlinCard, label: 'Dusk Roachlin', desc: 'A generic summon card.' },
                        ].map(({ src, label, desc }) => (
                            <div key={label} style={{ textAlign: 'center', maxWidth: '240px' }}>
                                <img
                                    src={src}
                                    alt={label + ' card art'}
                                    title={label}
                                    loading="lazy"
                                    style={{ width: '100%', borderRadius: '8px', display: 'block' }}
                                />
                                <strong style={{ display: 'block', marginTop: '8px' }}>{label}</strong>
                                <span style={{ fontSize: '0.85rem', color: '#ccc' }}>{desc}</span>
                            </div>
                        ))}
                    </div>
                </>
            ),
        },
        {
            date: '09/22/2026',
            content: (
                <>
                    <h1>From Unreal to C#: Rebuilding Sages of Ozvaram</h1>

                    <h2>Introduction</h2>
                    <p><b>Sages of Ozvaram</b> has entered a new stage of development. The project is still the same turn-based tactical RPG set in the world of Ozvaram, but the technology underneath it has changed. After developing the earlier version in Unreal Engine, I have rebuilt the project in C# with .NET 8 and MonoGame DesktopGL.</p>
                    <p>This was a large change, but it has given the game a clearer foundation. The current version is focused on the parts that matter most right now: hex-grid movement, turn order, Action Points, Mana, weapons, class abilities, spell cards, summon cards, and decks.</p>

                    <h2>Why We Moved Away from Unreal</h2>
                    <p>Unreal Engine was useful during the earlier stage of development. It helped establish the idea of the game and gave the project a place to explore its visual direction and basic gameplay. As the design became more specific, however, I found that the project needed a different kind of foundation.</p>
                    <p>C# and MonoGame became a better fit for the current scope and needs of <b>Sages of Ozvaram</b>. MonoGame is a lightweight framework rather than a large all-in-one engine, which suits a 2D tactical RPG well. It gives me more direct control over the game systems and source code, while keeping the development environment focused on the actual problems the game needs to solve.</p>
                    <p>The change also makes it faster to iterate on turn systems, combat rules, cards, decks, and procedural maps. Instead of working around a general-purpose engine structure, the project can use a code-driven, data-oriented approach. Classes, weapons, spells, summons, and status effects can be represented as focused pieces of data and logic that are easier to adjust as the design develops.</p>

                    <h2>Rebuilding the Core in C#</h2>
                    <p>The first step was rebuilding the project as a C# and .NET 8 MonoGame project. That meant recreating the systems that had already been explored, then reshaping them around the new structure. It was not simply a matter of moving files from one project to another. The transition provided an opportunity to decide which parts of the game should be flexible data and which parts should be rules handled by the code.</p>
                    <p>That distinction is important for a game with several classes and many possible cards. A spell should be able to describe its artwork, cost, statistics, and effects without requiring an entirely new system for every card. The same idea applies to summons, weapons, and status effects. The current implementation is still growing, but it is now moving in that direction.</p>

                    <h2>The Tactical Foundation</h2>
                    <p>A playable tactical map is now in place using a hex grid. Maps can also be generated procedurally, so the project is no longer limited to one hand-built arrangement. Procedural generation means that the map is assembled by rules when it is created, giving the game a foundation for varied encounters and more replayable battles.</p>
                    <p>Units can be placed on the map and take turns according to their Speed statistic. The action-point system is also in place. Movement, attacks, defensive actions, and Guard all use Action Points, giving each turn a limited set of choices instead of allowing every unit to perform everything at once.</p>
                    <p>The initial hero roster is made up of the Sorcerer, Warrior, Cleric, and Hunter. Each class has its own identity, weapons, statistics, and class-specific spell cards. Generic summon cards are also available, which means different classes can include summons in their decks rather than keeping that part of the game locked to one hero.</p>
                    <p><strong>[SCREENSHOT 1 & 2: Current tactical map and units]</strong></p>
                    <img src={A4} alt="New character select" title="Character Select" loading="lazy" style={{ width: '100%', maxWidth: '600px', margin: '15px 0' }} />
                    <img src={A5} alt="Randomly Generated Map" title="Randomly Generated Map" loading="lazy" style={{ width: '100%', maxWidth: '600px', margin: '15px 0' }} />

                    <h2>The Attack & Card Deck System</h2>
                    <p>Units have a set of attacks they can perfmorm, based on that unit's typing. Additional attacks are unlocked if that unit has a weapon equipped.</p>
                    <p><strong>[SCREENSHOT 3: Dynamic Attack Menu]</strong></p>
                    <img src={Attacks} alt="Attack menu" title="Attack Menu" loading="lazy" style={{ width: '100%', maxWidth: '600px', margin: '15px 0' }} />

                    <p>The card system is the newest major gameplay layer. Spell cards and summon cards are rendered dynamically from card templates, artwork, statistics, costs, and descriptions. This allows the same interface to present different cards while the underlying data changes. Placeholder card artwork and unit sprites are being used wherever final art is not available yet.</p>
                    <p>Class decks are randomly generated from class-specific spells and generic summon cards. Each unit now begins with three cards in hand, and cards are displayed along the bottom of the interface. Players can browse their hand, highlight cards with either the keyboard or cursor, and zoom in on a selected card to inspect it.</p>
                    <p><strong>[SCREENSHOT 4: Card hand and deck interface]</strong></p>
                    <p>The draw process is now manual. Players spend Action Points to draw cards from their deck, and the cost increases each time during a turn: 1 AP, then 2 AP, then 4 AP, and finally 8 AP. Cards are no longer drawn automatically at the start of each turn. This makes drawing a deliberate choice: a player has to decide whether another card is worth giving up Action Points that could have been spent on movement, an attack, or defense.</p>
                    <p><strong>[SCREENSHOT 5: Spell card close-up]</strong></p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: '15px 0' }}>
                        <img src={Cards1} alt="Cards" title="Random Cards" loading="lazy" style={{ width: '100%', maxWidth: '240px', borderRadius: '8px' }} />
                        <img src={Cards2} alt="Highlighted Card" title="Highlighted Card" loading="lazy" style={{ width: '100%', maxWidth: '240px', borderRadius: '8px' }} />
                        <img src={Cards3} alt="Another spell card" title="Another Spell" loading="lazy" style={{ width: '100%', maxWidth: '240px', borderRadius: '8px' }} />
                    </div>

                    <h2>Where the Project Stands Now</h2>
                    <p>The project now has a working tactical map, procedural generation, speed-based turns, Action Points, the four initial hero classes, and the first version of its deck and hand interface. The card templates can present spells and summons with their own artwork, costs, statistics, and descriptions. The current sprites and card images also make it easier to see how these systems will eventually fit together visually.</p>
                    <p><strong>[SCREENSHOT 4: Unit sprites or summon card]</strong></p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: '15px 0', alignItems: 'flex-end' }}>
                        <img src={SorcererSprite} alt="Sorcerer unit sprite" title="Sorcerer" loading="lazy" style={{ imageRendering: 'pixelated', height: '120px' }} />
                        <img src={LethiosSprite} alt="Warrior unit sprite" title="Warrior" loading="lazy" style={{ imageRendering: 'pixelated', height: '120px' }} />
                        <img src={ClericSprite} alt="Cleric unit sprite" title="Cleric" loading="lazy" style={{ imageRendering: 'pixelated', height: '120px' }} />
                        <img src={HunterSprite} alt="Hunter unit sprite" title="Hunter" loading="lazy" style={{ imageRendering: 'pixelated', height: '120px' }} />
                    </div>
                    <p>This is still an early gameplay layer. The deck, hand, card presentation, and draw-cost systems are present, but actual spell casting and summon deployment are still being developed. Full combat resolution is not complete, so the current version should be understood as a foundation for those interactions rather than a finished battle system.</p>

                    <h2>What Comes Next</h2>
                    <p>The next stage is about connecting the cards to the tactical game. Players need to be able to cast spells directly from their hand, select valid targets, and follow range rules. Playing a card will also need to spend Mana, just as movement and attacks spend Action Points.</p>
                    <p>Summons will need their own deployment rules and behavior. Card effects will then be connected to combat, healing, buffs, debuffs, and movement. I also need to add discard and deck reshuffling rules, refine the interface and card interactions, and replace the placeholder artwork with final assets.</p>
                    <p>Once those pieces are working together, balancing can begin in a more meaningful way. Class strengths, spells, summons, Action Point costs, and Mana costs will all need testing and adjustment. The tactical map and combat encounters will expand alongside that work, so the systems are tested in situations that feel closer to the intended game.</p>

                    <h2>Closing Development Note</h2>
                    <p>Moving from Unreal Engine to C# was a significant step, but it has made the direction of <b>Sages of Ozvaram</b> feel more focused. The project now has a foundation that matches its current needs and gives me direct control over the systems I am building. There is still a lot to solve before the cards become fully playable, but the map, units, turns, decks, and hands are beginning to form a coherent game. I will keep building it piece by piece.</p>
                </>
            ),
        },
        {
            date: '10/01/2026',
            content: (
                <>
                    <h1>Spells Unleashed &mdash; Mana, Casting &amp; Class Kits</h1>
                    <p>Last time I said the next step was connecting the cards to the tactical game. Well, the cards have been sitting in your hand looking pretty for long enough. This update is all about making magic actually <i>do</i> something in <b>Sages of Ozvaram</b>.</p>

                    <h2>Mana Flows</h2>
                    <p>MP is now a living resource that refills every turn &mdash; but not equally for everyone. Sorcerers, as the realm's true spellcasters, regenerate mana the fastest. Clerics follow close behind, while Warriors and Hunters, who'd rather solve problems with steel and arrows, recover it the slowest. Choose your class, choose your rhythm.</p>
                    <p>I also squashed a sneaky bug: swinging a Staff or Wand used to drain mana even on a plain basic attack. Not anymore &mdash; only true magic attacks like Frost Blast and Arcane Missile will dip into your reserves now.</p>

                    <h2>Cast It For Real</h2>
                    <p>Spells have officially graduated from &ldquo;look but don't touch.&rdquo; Pick a card from your hand, spend the AP and MP, choose your target (or just let it erupt around you), and watch it land. Single-target blasts and spells that hit everything standing next to you are fully live &mdash; around 20 of them across the roster, and counting.</p>

                    <h2>Three New Class Kits</h2>
                    <p>Sorcerers, Warriors, and Hunters each now have a full kit of 15 class spells, on top of the 10 Generic spells anyone can cast and the trusty Arcane Bolt:</p>
                    <p><b>Sorcerer</b> &mdash; Raw elemental and arcane devastation. Hurl a <b>Fireball</b>, freeze the field with <b>Frost Nova</b>, arc <b>Chain Lightning</b> through a crowd, or unleash an <b>Arcane Orb</b>. When things get dicey, <b>Blink</b> away, raise a <b>Mana Shield</b>, or <b>Enchant Weapon</b> to give your strikes an arcane edge.</p>
                    <p><b>Warrior</b> &mdash; Buffs, summoned weapons, shields and armor, and brutal weapon techniques. Spin into a <b>Whirlwind</b>, <b>Charge</b> into the fray, finish them with <b>Execute</b>, hunker down behind a <b>Shield Wall</b>, or let loose your <b>Rage</b>.</p>
                    <p><b>Hunter</b> &mdash; Ranged precision, traps, and beasts. Rain down <b>Multi-Shot</b>, <b>Place Trap</b> for the unwary, <b>Track</b> your quarry, paint it with <b>Hunter's Mark</b>, and even <b>Tame Beast</b> to fight at your side.</p>

                    <h2>Beware the Dusk Roachlin</h2>
                    <p>Remember that Roachlin sprite from the artwork update? It's now the game's first fully-statted, playable summon. These cave-dwelling critters can't stand daylight, but in the dark they swarm &mdash; and they never come alone.</p>
                    <img
                        src={DuskRoachlinCard}
                        alt="Dusk Roachlin card art"
                        title="Dusk Roachlin"
                        loading="lazy"
                        style={{ width: '100%', maxWidth: '240px', borderRadius: '8px', display: 'block', margin: '15px 0' }}
                    />

                    <p>More spells are coming online with every update. Stay tuned, adventurer!</p>
                </>
            ),
        },
        {
            date: '10/21/2026',
            content: (
                <>
                    <h1>Pack Your Bags &mdash; Items, Portals &amp; Battlefield Polish</h1>
                    <p>Last time, spells went from decorative to devastating. This update is about everything <i>around</i> the spellcasting &mdash; carrying gear, summoning smarter, and actually seeing what a buff is doing to you mid-fight.</p>

                    <h2>Items &amp; Potions</h2>
                    <p>Every unit now has a real Items menu &mdash; not just a list of what's equipped, but something you can actually use. Open it up on your turn to inspect any weapon (stats, what attacks it grants, the works), swap what's in your hands for a cost, or crack open a potion. Speaking of which: <b>Conjure Potions</b> finally does something &mdash; cast it and you'll walk away with a Minor HP Potion, a Minor MP Potion, and a Minor AP Potion, ready to drink the moment you need them.</p>
                    <img src={ItemMenu} alt="Items menu listing equipped weapon, pistol and dagger" title="Items Menu" loading="lazy" style={{ width: '100%', maxWidth: '600px', margin: '15px 0' }} />

                    <h2>Open a Portal</h2>
                    <p>Summoning just got a wrinkle, in a good way. The first creature you summon in a fight now requires planting a <b>Generic Portal</b> on the field first &mdash; a small mana investment that pays off, since every summon after that comes through for free as long as the portal stands. Destroy someone's portal and you've cut off their reinforcements until they open a new one. Portals are the first of a new breed of battlefield objects we're calling <b>Relics</b> &mdash; things that can take a hit and go down, but never act on their own.</p>
                    <img src={PortalShot} alt="Generic Portal relic placed on the battlefield next to a summoned creature" title="Generic Portal" loading="lazy" style={{ width: '100%', maxWidth: '600px', margin: '15px 0' }} />

                    <h2>See Your Buffs</h2>
                    <p>Buffs and debuffs are no longer a mystery you have to remember you cast. Hover over any unit (or just glance at your own) and you'll see exactly what's boosting their stats and by how much &mdash; Brace's steady +4, Guard's bonus while they're hunkered down, all of it laid out at a glance. Scouting the field in View Map mode now also lets you pull up a full stat sheet for any unit in view.</p>
                    <img src={BuffsShot} alt="Unit stat sheet showing active buffs and effects" title="Buffs & Stat Sheet" loading="lazy" style={{ width: '100%', maxWidth: '600px', margin: '15px 0' }} />

                    <h2>Smaller Things Worth Mentioning</h2>
                    <ul>
                        <li><b>Forced Sleep</b> now heals the instant you cast it, so a quick nap-and-wake is actually worth doing.</li>
                        <li><b>Meditate</b>'s stacking bonus got reined in &mdash; it was getting a little absurd at full stacks.</li>
                        <li>Landing a hit actually feels like landing a hit now: units flinch and flash on impact instead of just losing a number off their HP bar.</li>
                    </ul>
                    <img src={DamageShot} alt="Unit flashing on impact after taking a hit" title="Hit Feedback" loading="lazy" style={{ width: '100%', maxWidth: '600px', margin: '15px 0' }} />

                    <p>That's the gear and ground-level stuff sorted. Stay tuned, adventurer!</p>
                </>
            ),
        },
        {
            date: '11/03/2026',
            content: (
                <>
                    <h1>Uncharted Territory &mdash; Abilities, Threat &amp; a World Without Edges</h1>
                    <p>Last time it was gear, portals, and finally being able to see what's buffing you mid-fight. This update goes bigger: units picked up real innate abilities, enemies got noticeably smarter about who they're actually mad at, and &mdash; the big one &mdash; you can now wander off the beaten path entirely.</p>

                    <h2>Abilities: More Than Just Attacks</h2>
                    <p>Units can now have <b>Abilities</b> &mdash; a new category of action, separate from your weapon swings and your spell hand, granted innately by rank, race, or sometimes just who you are. First one out the gate: every Elite or Hero-rank unit (that's your four apprentice heroes) can now cast <b>Summon Portal</b> on its own, conjuring a Generic Portal with no creature attached. Open one up ahead of time and your first real summon of the fight comes through without paying the usual portal toll.</p>
                    <img
                            src={AbilityPortal}
                            alt="Generic Portal ability being cast by a unit"
                            title="Ability: Summon Portal"
                            loading="lazy"
                            style={{ width: '100%', maxWidth: '300px' }}
                        />
                    <h2>Smarter Threat</h2>
                    <p>The way enemies decide who to go after got a full rework. Taking a big hit now draws noticeably more ire than a glancing one &mdash; and landing a solid hit on someone eases off your own aggression toward them a little, instead of grudges only ever building in one direction. Afflictions ratchet up threat with every turn they're active, not just the moment they land. And healing &mdash; as it should &mdash; now draws the most attention of anything you can do. Top off three allies mid-fight and don't be surprised when every nearby enemy suddenly has eyes only for your healer.</p>
<div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', margin: '15px 0' }}>
                        <img
                            src={Aggro1}
                            alt="Aggro meter showing threat levels of different units on the battlefield"
                            title="Aggro Meter"
                            loading="lazy"
                            style={{ width: '100%', maxWidth: '300px' }}
                        />
                        <img
                            src={Aggro2}
                            alt="Aggro meter showing threat levels of different units on the battlefield"
                            title="Aggro Meter"
                            loading="lazy"
                            style={{ width: '100%', maxWidth: '300px' }}
                        />
                    </div>
                    <h2>The World Grows Grass (Literally)</h2>
                    <p>Grass tiles aren't just scenery anymore &mdash; they're something you can interact with. The Aetherfluff Beetle picked up a new trick, <b>Consume</b>: let it loose on a patch of grass and it'll eat the tile clean, leaving behind a pinch of Mana Powder for anyone willing to pick it up and cash in a quick 10 MP.</p>
                    <img
                            src={Grass}
                            alt="Patch of grass in the game world"
                            title="Grass Tile"
                            loading="lazy"
                            style={{ width: '100%', maxWidth: '300px' }}
                        />
                    <h2>Open World: Wander as Far as You Like</h2>
                    <p>This is the headline feature. A brand-new third mode sits alongside Arena and Debug on the Start Menu: <b>Open World</b>. Pick a hero and step out onto a procedurally generated map that keeps generating as you walk &mdash; cross too far toward any edge and a fresh stretch of terrain streams in to meet you, seamlessly, with the ground you left behind saved exactly as you left it in case you ever turn back around.</p>
                    <p>No combat waiting out there yet &mdash; this is the foundation for real exploration, with encounters planned for later &mdash; but fog of war is live (you can see about 10 tiles around yourself), and the whole thing is built to never run out of room in any direction. Getting the camera to behave politely while free-looking around a map with no fixed edges turned into its own small saga &mdash; several rounds of &ldquo;okay, NOW is it actually staying in bounds&rdquo; &mdash; but it's in a good, stable place now.</p>
                    <img
                            src={OpenWorld}
                            alt="Open World map in the game"
                            title="Open World"
                            loading="lazy"
                            style={{ width: '100%', maxWidth: '300px' }}
                        />
                    <h2>Smaller Things Worth Mentioning</h2>
                    <ul>
                        <li>The old flat aggro numbers are gone &mdash; combat should feel a lot more like enemies are reacting to what you're actually doing, not just rolling dice.</li>
                        <li>A real performance bug in how hex tiles get painted got fixed along the way &mdash; the game should feel noticeably smoother now, Open World especially.</li>
                    </ul>

                    <p>That's abilities, threat, and the open road covered. Stay tuned, adventurer!</p>
                </>
            ),
        },
        {
            date: '11/26/2026',
            content: (
                <>
                    <h1>Teeth at Last &mdash; Marked, Bonded &amp; Camouflaged</h1>
                    <p>Last time it was abilities, aggro, and stepping off the map entirely into the Open World. This update is smaller in scope but satisfying in a different way: a handful of cards that had been sitting in your hand looking good and doing absolutely nothing finally have real teeth, plus a new face for one of your oldest little companions.</p>

                    <h2>Camouflage Actually Hides You Now</h2>
                    <p><b>Camouflage</b> used to just hand you a flat +Evasion and call it a day &mdash; fine on paper, but it never really felt like &ldquo;blending into the surroundings.&rdquo; It now grants real <b>Weak Invisibility</b>: cast it and enemies simply can't see you at all, unless one of them gets within 3 tiles. Move, Guard, or End your turn and the illusion holds; do anything else and it breaks.</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: '15px 0' }}>
                        {[
                            { src: Cammo1, label: 'Camouflage', desc: 'Placeholder AI art for now — every placeholder in the game will eventually be replaced with human-made art.', isCard: true },
                            { src: Cammo2, label: 'Still visible to your own side', desc: "The caster's own team can always see an invisible ally, same as ever." },
                            { src: Cammo3, label: "Hidden from the enemy's eyes", desc: "Enemy units simply can't see a camouflaged unit from beyond 3 tiles." },
                            { src: Cammo4, label: 'Get too close, and it breaks', desc: 'Move within 3 tiles of a camouflaged unit and it reveals itself.' },
                        ].map(({ src, label, desc, isCard }) => (
                            <div key={label} style={{ textAlign: 'center', maxWidth: '260px' }}>
                                <img
                                    src={src}
                                    alt={label}
                                    title={label}
                                    loading="lazy"
                                    style={{ width: '100%', borderRadius: isCard ? '8px' : '4px', display: 'block' }}
                                />
                                <strong style={{ display: 'block', marginTop: '8px' }}>{label}</strong>
                                <span style={{ fontSize: '0.85rem', color: '#ccc' }}>{desc}</span>
                            </div>
                        ))}
                    </div>

                    <h2>Hunter's Mark Actually Marks Something</h2>
                    <p>Paint a distant enemy with <b>Hunter's Mark</b> and for the next 3 turns, everything that hits them &mdash; your attacks, your allies', anyone's &mdash; deals 15% more damage, with mitigation already factored in before that bonus lands. It's a real damage amplifier now, not just a status icon that used to do nothing at all.</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: '15px 0' }}>
                        {[
                            { src: Hunter1, label: "Hunter's Mark", desc: 'Placeholder art, same as every card still waiting on its final look.', isCard: true },
                            { src: Hunter2, label: "What the card promises", desc: "The card's own damage-bonus descriptor, spelled out plainly." },
                            { src: Hunter3, label: 'Marked, and it shows', desc: 'The Marked affliction listed on a target’s own status effects.' },
                            { src: Hunter4, label: 'Showing its work', desc: 'The dev console’s full damage math, the +15% Marked bonus included.' },
                        ].map(({ src, label, desc, isCard }) => (
                            <div key={label} style={{ textAlign: 'center', maxWidth: '260px' }}>
                                <img
                                    src={src}
                                    alt={label}
                                    title={label}
                                    loading="lazy"
                                    style={{ width: '100%', borderRadius: isCard ? '8px' : '4px', display: 'block' }}
                                />
                                <strong style={{ display: 'block', marginTop: '8px' }}>{label}</strong>
                                <span style={{ fontSize: '0.85rem', color: '#ccc' }}>{desc}</span>
                            </div>
                        ))}
                    </div>

                    <h2>Beast Bond Strengthens Your Companion</h2>
                    <p>Tamed a beast and want it hitting harder and moving faster? <b>Beast Bond</b> now grants your tamed companion +4 Strength and +4 Speed for 3 turns &mdash; a real bond, not just a nice sentence on a card. Try to cast it with no tamed beast nearby and it'll politely tell you there's nothing to bond with, instead of pretending to do something.</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: '15px 0' }}>
                        {[
                            { src: Beast1, label: 'Beast Bond', desc: 'Placeholder art, same as Hunter’s Mark above.', isCard: true },
                            { src: Beast2, label: 'A stronger, faster Bearat', desc: 'The Bonded buff on a tamed Bearat — +4 STR, +4 Speed, right there on its stat sheet.' },
                        ].map(({ src, label, desc, isCard }) => (
                            <div key={label} style={{ textAlign: 'center', maxWidth: '260px' }}>
                                <img
                                    src={src}
                                    alt={label}
                                    title={label}
                                    loading="lazy"
                                    style={{ width: '100%', borderRadius: isCard ? '8px' : '4px', display: 'block' }}
                                />
                                <strong style={{ display: 'block', marginTop: '8px' }}>{label}</strong>
                                <span style={{ fontSize: '0.85rem', color: '#ccc' }}>{desc}</span>
                            </div>
                        ))}
                    </div>

                    <h2>A New Face for the Aetherfluff Beetle</h2>
                    <p>The Aetherfluff Beetle &mdash; your mana-restoring little buddy &mdash; finally traded in its generic placeholder look for real art of its own. It's got its own unique sprite on the battlefield now instead of the shared gray pawn stand-in every unfinished summon uses, and its own card art in your hand instead of the generic summon-card template.</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: '15px 0', alignItems: 'flex-end' }}>
                        <div style={{ textAlign: 'center' }}>
                            <img
                                src={AetherfluffBeetleSprite}
                                alt="Aetherfluff Beetle battlefield sprite"
                                title="Aetherfluff Beetle"
                                loading="lazy"
                                style={{ imageRendering: 'pixelated', height: '140px', display: 'block', margin: '0 auto' }}
                            />
                            <span style={{ fontSize: '0.8rem', color: '#ccc', marginTop: '6px', display: 'block' }}>Its new battlefield sprite</span>
                        </div>
                        <div style={{ textAlign: 'center', maxWidth: '240px' }}>
                            <img
                                src={AetherBeetleCard}
                                alt="Aetherfluff Beetle card art"
                                title="Aetherfluff Beetle"
                                loading="lazy"
                                style={{ width: '100%', borderRadius: '8px', display: 'block' }}
                            />
                            <span style={{ fontSize: '0.8rem', color: '#ccc', marginTop: '6px', display: 'block' }}>Its new card art</span>
                        </div>
                    </div>

                    <h2>Smaller Things Worth Mentioning</h2>
                    <ul>
                        <li>Curious exactly how a hit's damage adds up? The dev console/terminal log now prints the full math behind every landed hit &mdash; base damage, stat scaling, crits, racial vulnerabilities, Hunter's Mark's own bonus, and mitigation &mdash; not just the final number.</li>
                    </ul>

                    <p>That's three cards finally earning their keep, and a beetle with a face of its own. Stay tuned, adventurer!</p>
                </>
            ),
        },
        {
            date: '12/17/2026',
            content: (
                <>
                    <h1>Spellbooks Complete &mdash; Knockback, Fire, Frost &amp; Falling Trees</h1>
                    <p>Big milestone this time: <b>every Sorcerer and Hunter spell is now implemented and fully play-tested</b>. Rather than walk through them one by one, you can browse every attack and spell for each class over on the <Link to="/games">Games page</Link> &mdash; just open the Characters tab and click a character. Instead, this post is about the new systems those spells dragged into the game with them.</p>

                    <h2>Knockback That Actually Knocks You Back</h2>
                    <p>Knockback now comes in severities &mdash; Weak, Minor, Moderate, Major and Severe &mdash; ranging from a 1-tile shove to sending a unit flying 10 tiles. Get knocked into a wall, a tree, or the edge of the map and you <b>bounce</b>, carrying the rest of the knockback (minus one) back the other way. Get knocked into <i>another unit</i> and you bounce off them too &mdash; and they take damage from the impact, with a chance of being knocked flat on their back. Line enemies up carefully and one big blast can bowl through a whole group.</p>

                    <figure style={{ margin: '15px 0' }}>
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            style={{ width: '100%', maxWidth: '600px', display: 'block' }}
                        >
                            <source src={KnockbackDemo} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        <figcaption style={{ fontSize: '0.85rem', color: '#ccc', marginTop: '6px' }}>Knocked flying &mdash; bouncing off walls and other units, spinning through the air.</figcaption>
                    </figure>

                    <h2>Animations</h2>
                    <p>Things finally move like they should. Knocked-back units are <b>tossed</b> through the air in arcs, hopping off whatever they hit &mdash; and the heaviest knockbacks send them spinning. Every projectile is its own animated object now, so a volley of bolts flies as a volley, each on its own curve, instead of a single shot standing in for all of them. Some spells also leave slow-moving projectiles out on the map that you can watch drift toward their target (and get out of the way of).</p>

                    <figure style={{ margin: '15px 0' }}>
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            style={{ width: '100%', maxWidth: '600px', display: 'block' }}
                        >
                            <source src={ProjectileAnimation} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        <figcaption style={{ fontSize: '0.85rem', color: '#ccc', marginTop: '6px' }}>Every bolt is its own animated projectile, and slow projectiles drift across the map toward their target.</figcaption>
                    </figure>

                    <h2>Burning &amp; Wildfire</h2>
                    <p><b>Burning</b> was overhauled into tiers &mdash; Weak, Minor, Moderate, Major and Severe &mdash; each dealing a fixed amount of fire damage every turn and escalating the longer it lasts. Fire also spreads: <b>grass catches alight</b>, and a wildfire will crawl across the map, burning anyone standing in it, until it burns itself out or rain or water puts it out. Scorched grass is left behind as bare dirt. Being Wet keeps you from catching fire at all.</p>

                    <figure style={{ margin: '15px 0' }}>
                        <img
                            src={Flames}
                            alt="A field of burning grass"
                            title="A field of burning grass"
                            loading="lazy"
                            style={{ width: '100%', maxWidth: '600px', display: 'block', borderRadius: '4px' }}
                        />
                        <figcaption style={{ fontSize: '0.85rem', color: '#ccc', marginTop: '6px' }}>A whole field of grass set alight &mdash; watch your step.</figcaption>
                    </figure>

                    <h2>Frost: Frostbite &amp; Ice Nova</h2>
                    <p>The cold now bites. <b>Frostbite</b> (also in tiers) deals frost damage every time its victim spends AP, so every action hurts. <b>Ice Nova</b> leaves units chilled, slowing them down and making them easier to hit.</p>

                    <figure style={{ margin: '15px 0' }}>
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            style={{ width: '100%', maxWidth: '600px', display: 'block' }}
                        >
                            <source src={FrostNovaClip} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        <figcaption style={{ fontSize: '0.85rem', color: '#ccc', marginTop: '6px' }}>A wave of frost bursting out around the caster, chilling every unit it touches.</figcaption>
                    </figure>

                    <h2>Trees</h2>
                    <p>Forests now have real <b>trees</b> in them. They block movement and projectiles, can be chopped down (sharp weapons do extra damage), and drop <b>Wood</b> when felled. They also burn &mdash; a tree caught in a wildfire will eventually collapse into <b>Ash</b> instead.</p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', margin: '15px 0' }}>
                        {[
                            { src: Tree1, label: 'Trees in the forest', desc: 'Click a forest tile to see its tree: it blocks movement, has its own HP, and can catch fire from nearby flames.' },
                            { src: Tree2, label: 'Timber!', desc: 'A felled tree leaves a Wood log behind to pick up.' },
                        ].map(({ src, label, desc }) => (
                            <div key={label} style={{ textAlign: 'center', maxWidth: '380px' }}>
                                <img
                                    src={src}
                                    alt={label}
                                    title={label}
                                    loading="lazy"
                                    style={{ width: '100%', borderRadius: '4px', display: 'block' }}
                                />
                                <strong style={{ display: 'block', marginTop: '8px' }}>{label}</strong>
                                <span style={{ fontSize: '0.85rem', color: '#ccc' }}>{desc}</span>
                            </div>
                        ))}
                    </div>

                    <h2>Smaller Things Worth Mentioning</h2>
                    <ul>
                        <li><b>Channeled spells:</b> some spells now take a few turns to charge. Get Stunned, put to Sleep or Silenced mid-channel and the spell fizzles out.</li>
                        <li><b>Silence</b> is a new affliction: no spells or abilities (summoning included), though attacks and items still work.</li>
                        <li><b>Smarter afflictions:</b> an affliction's chance to land now depends on the attacker's INT against the target's RES (STR against DEF for physical hits). Hazardous tiles stay a simple flat chance.</li>
                        <li><b>Multi-hit attacks</b> roll every hit separately, and some can misfire onto nearby tiles. Some attacks are now <b>Unavoidable</b> and simply can't miss.</li>
                        <li>Clicking a map tile now opens a <b>Tile menu</b> describing everything on it, and hover tooltips got a lot richer.</li>
                        <li>Press <b>Escape</b> mid-match for a pause menu &mdash; Resume, <b>Restart Match</b>, or Quit.</li>
                        <li>Animals can no longer pick up items. Sorry, Bearat.</li>
                        <li>Every dice roll in the game &mdash; hits, crits, afflictions, coin flips, even the weather &mdash; is now printed to the log, so you can see exactly why that 95% shot missed.</li>
                    </ul>

                    <p>Two classes down, two to go. Stay tuned, adventurer!</p>
                </>
            ),
        },
        {
            date: '12/28/2026',
            content: (
                <>
                    <h1>Every Spell Complete &mdash; Clerics, Warriors &amp; Taking to the Skies</h1>
                    <p>Another huge milestone: <b>every spell for all four classes is now implemented and fully play-tested</b> &mdash; the Cleric and the Warrior have joined the Sorcerer and Hunter. As before, you can browse every attack and spell over on the <Link to="/games">Games page</Link> (Characters tab, then click a character). This post covers the new systems those two classes brought with them, plus a big batch of work on summons &mdash; including the game's first <b>flying</b> creature.</p>

                    <h2>Everything Moves Through the World</h2>
                    <p>A unit never simply teleports from A to B anymore. Whether it walks, gets knocked back, charges, leaps, blinks, or is pulled by a spell, it travels through <b>every tile in between</b> &mdash; and whatever is on those tiles reacts the moment it passes. Knock an enemy back across a trap and the trap goes off mid-flight, stopping them right there. Bounce someone back and forth through a hazard and it hits them each time they pass. This one rule quietly makes every other system on this page work together.</p>

                    <h2>Aggression Now Has Teeth</h2>
                    <p>Every unit tracks how angry it is at every other unit, on a scale from 0 to 20. Until now that mostly nudged the AI's choices &mdash; now it's a rule. Once a unit's aggression toward a visible enemy reaches <b>10 or more</b>, it becomes <b>fixated</b>: it can only attack that target or move toward it. If several enemies have pushed it past 10, it goes after whoever angered it most. That applies to you, too &mdash; a fixated hero's menus lock down to attacking and closing in. A fixated unit also <b>can't Guard or end its turn</b> while it still has a way to attack or approach its target; it has to keep pressing the attack until its aggression drops below 10.</p>
                    <p>This turns aggression into something you can play with. The Warrior can <b>Taunt</b> a single target or let out a <b>Challenging Roar</b> to drag every nearby enemy's attention onto themselves, while the Cleric can calm a foe with <b>Clear Mind</b> &mdash; or punish an angry one with <b>Divine Rebuke</b>, which barely stings a calm enemy but hits devastatingly hard against one at full fury.</p>

                    <figure style={{ margin: '15px 0' }}>
                        <img
                            src={AggroLockShot}
                            alt="A fixated unit's turn"
                            title="A fixated unit's turn"
                            loading="lazy"
                            style={{ width: '100%', maxWidth: '600px', display: 'block', borderRadius: '4px' }}
                        />
                        <figcaption style={{ fontSize: '0.85rem', color: '#ccc', marginTop: '6px' }}>Fixated: no Guard, no End &mdash; only attacking or closing in on the target.</figcaption>
                    </figure>

                    <h2>Healing Has a Type</h2>
                    <p>Just like damage, healing now has a type &mdash; the Cleric's heals are <b>LIGHT</b>. (That will matter more down the road: the undead and demons won't enjoy being "healed" by holy light.) Healing a friend draws the attention of nearby enemies, but patching up an enemy or a neutral creature doesn't. There's also a brand-new <b>DARK</b> damage type, wielded by the reworked Dusk Roachlin Priest.</p>

                    <h2>Lingering Magic: Pillars, Auras &amp; Shields</h2>
                    <p>Several spells now leave something behind on the battlefield:</p>
                    <ul>
                        <li><b>Pillars of light</b> &mdash; Dawnfire Smite calls a beam down onto a tile that blinds whoever it strikes, then stands for several turns, searing enemies who pass through it and gently healing allies.</li>
                        <li><b>Auras that follow you</b> &mdash; Halo of Tez is a toggle you can switch on and off, healing every ally around the Cleric each turn for a small mana upkeep. The Warrior's <b>Shield Wall</b> halves the damage taken by everyone near them. Both move with their caster, and affect allies the caster passes along the way.</li>
                        <li><b>Revealing the hidden</b> &mdash; Hallowed Ward lights up a far-off area, lifting the fog of war and exposing invisible units for a couple of turns.</li>
                        <li><b>Toughening up</b> &mdash; buffs like <b>Last Stand</b> (more DEF and RES the closer you are to death), <b>Rage</b> (more STR every time you're hit) and <b>Counter Stance</b> (answering melee hits with your own weapon) make the Warrior a real wall.</li>
                    </ul>

                    <figure style={{ margin: '15px 0' }}>
                        <img
                            src={DawnfireSmiteShot}
                            alt="Dawnfire Smite's pillar of light"
                            title="Dawnfire Smite's pillar of light"
                            loading="lazy"
                            style={{ width: '100%', maxWidth: '600px', display: 'block', borderRadius: '4px' }}
                        />
                        <figcaption style={{ fontSize: '0.85rem', color: '#ccc', marginTop: '6px' }}>Dawnfire Smite's pillar of light, searing enemies who pass through it.</figcaption>
                    </figure>

                    <h2>Height &amp; Flight</h2>
                    <p>The battlefield now has a third dimension. Every unit and object has a <b>height</b>, and attacks have a vertical reach as well as a horizontal one &mdash; shooting down at a target is easier than shooting up at one. Trees now come in all sizes, from 4 to 20 meters tall.</p>
                    <p>The first creature to make use of it is the <b>Gloamraven Ossuary</b>, a primitive giant corvid. It can <b>Ascend</b> and <b>Descend</b>, flying over the battlefield out of reach &mdash; but it has to swoop down to attack, putting itself at risk. Stun it, put it to sleep or knock it down and it drops out of the sky, taking fall damage. Its signature move is <b>Grab</b>: it snatches up a unit and carries it off into the air. The captive can try to <b>Struggle</b> free, the raven might lose its grip, or it can simply let go &mdash; and whoever falls takes damage from the height. The Gloamraven is still being play-tested, so expect changes.</p>

                    {/* IMAGE PLACEHOLDER GOES HERE - Screenshot: the Gloamraven Ossuary in flight (or carrying a grabbed unit). Suggested file: images/Blog/12282026/Gloamraven.png */}

                    <h2>Summons, Reworked</h2>
                    <p>Seven of the game's summons are now fully play-tested, and several got a new identity along the way:</p>
                    <ul>
                        <li><b>Brambleboar</b> &mdash; now the fastest creature in the game: fragile and weak in a fight, but it leaves a <b>trail of brambles</b> wherever it runs. Anything stepping through takes damage, slows down and starts bleeding. Brambles wither after a few turns, or the moment a hit lands on anyone standing in them.</li>
                        <li><b>Mireback Slogger</b> &mdash; gained <b>Bulwark</b>, turning itself into a living wall that shrugs off almost all damage, but can't move until its next turn.</li>
                        <li><b>Lanternmoth Cinderwing</b> &mdash; a glowing cave moth that spreads small bursts of mana, healing and calm to nearby allies, and can set targets alight with its Ember Spray.</li>
                        <li><b>Dusk Roachlin Priest</b> &mdash; its Shadow Weave is now a cone of DARK damage, and its new <b>Chitin Ward</b> heals allies (twice as well for fellow Roachlins).</li>
                        <li><b>Bearat</b> &mdash; its Maul now hits much harder, with a chance to Stun and to cause Bleeding. A proper attack summon at last.</li>
                        <li><b>Siltfin Mawpike</b> <i>(still in testing)</i> &mdash; a river-dwelling ambush predator. Slow and easy to spot on land, but in water it vanishes beneath the surface, faster and deadlier &mdash; until it strikes and gives itself away.</li>
                    </ul>

                    {/* IMAGE PLACEHOLDER GOES HERE - Screenshot: a Brambleboar's bramble trail across the map. Suggested file: images/Blog/12282026/Brambles.png */}

                    <h2>Smaller Things Worth Mentioning</h2>
                    <ul>
                        <li><b>Disarm</b> knocks a weapon clean out of its owner's hands &mdash; it lands on the ground, and anyone can pick it up. Weapons and consumables now share one carry-weight limit.</li>
                        <li><b>Bodyguard</b> keeps the Warrior glued to an ally, blocking enemies who try to close in, intercepting shots aimed at them, and swapping places to take a melee hit in their stead.</li>
                        <li><b>Iron Will</b> makes the Warrior immune to anything that would stop them moving &mdash; Stun, Root, Sleep, Slow and Knockdown alike.</li>
                        <li>Attacks are now properly sorted into <b>melee</b> and <b>ranged</b>.</li>
                        <li>The Debug sandbox now has two teams (Sorcerer and Hunter against Warrior and Cleric), and the dev console gained commands to afflict any unit or set exactly how angry one unit is at another &mdash; handy for testing all of the above.</li>
                    </ul>

                    <p>Four classes down &mdash; now the real fun of making them fight each other begins. Stay tuned, adventurer!</p>
                </>
            ),
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(blogPosts.length - 1);

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    };

    const handleNext = () => {
        if (currentIndex < blogPosts.length - 1) {
            setCurrentIndex(currentIndex + 1);
        }
    };

    const currentPost = blogPosts[currentIndex];

    return (
        <div style={{ padding: '20px', color: 'white' }}>
            <h2>Development Blog</h2>
            <div style={{ marginBottom: '15px' }}>
                <strong>Date:</strong> {currentPost.date}
            </div>
            <div style={{ marginBottom: '15px' }}>
                {currentPost.content}
            </div>
            <div>
                <button
                    onClick={handlePrevious}
                    disabled={currentIndex === 0}
                    style={{
                        padding: '5px 10px',
                        marginRight: '10px',
                        backgroundColor: currentIndex === 0 ? '#ccc' : '#000',
                        color: currentIndex === 0 ? '#666' : '#fff',
                        border: '1px solid #ccc',
                        cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
                    }}
                >
                    Previous
                </button>
                <button
                    onClick={handleNext}
                    disabled={currentIndex === blogPosts.length - 1}
                    style={{
                        padding: '5px 10px',
                        backgroundColor: currentIndex === blogPosts.length - 1 ? '#ccc' : '#000',
                        color: currentIndex === blogPosts.length - 1 ? '#666' : '#fff',
                        border: '1px solid #ccc',
                        cursor: currentIndex === blogPosts.length - 1 ? 'not-allowed' : 'pointer',
                    }}
                >
                    Next
                </button>
            </div>
        </div>
    );
}

export default Blog;
