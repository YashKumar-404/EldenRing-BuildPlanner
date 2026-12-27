import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  Swords,
  Backpack,
  Skull,
  Bookmark,
  ChevronDown,
  ChevronRight,
  RotateCcw,
  Minus,
  Plus,
  Save,
  MapPin,
  UserRound,
  SlidersHorizontal,
  Check,
  Search,
  X,
  Flame,
  Droplet,
  Snowflake,
  Sparkles,
  Zap,
  Heart,
  Brain,
  BicepsFlexed,
  Hand,
  Orbit,
  Eye,
  Sun,
  Sword,
  Crown,
  Info,
  Menu,
  Trash2,
  ArrowRight,
  ExternalLink,
  Leaf,
  Mountain,
  Feather,
} from "lucide-react";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/cinzel/latin-600.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import {
  stats,
  short,
  classes,
  areas,
  bosses,
  items,
  groups,
  byName,
  profile,
  level,
  archetype,
  targetOf,
} from "./world.js";
import { rank, locations } from "./engine.js";
import "./style.css";

const tabs = [
  ["Build Planner", Swords],
  ["Inventory", Backpack],
  ["Boss Guide", Skull],
  ["Saved Builds", Bookmark],
];
const descriptions = [
  "Tailor your attributes and encounter to discover your strongest builds.",
  "Track your gear to personalize build recommendations.",
  "Explore boss weaknesses and plan your next encounter.",
  "Revisit your favorite loadouts with your current stats and gear.",
];
const keys = [
  "All builds",
  "Owned weapons",
  "No respec needed",
  "Available at my level",
  "Shadow of the Erdtree",
];
const colors = [
  "#cf6258",
  "#6999d5",
  "#91b164",
  "#ce8b5c",
  "#d5b36b",
  "#66bdd5",
  "#ebc66c",
  "#bf82ac",
];
function AttributeIcon({ i }) {
  const Icon = [Heart, Brain, Leaf, BicepsFlexed, Hand, Orbit, Sun, Eye][i];
  return <Icon className="attributeIcon" style={{ color: colors[i] }} />;
}
const types = {
  Fire: Flame,
  Bleed: Droplet,
  Frostbite: Snowflake,
  Magic: Sparkles,
  Lightning: Zap,
  Holy: Sun,
  Rot: Leaf,
  Strike: Mountain,
  Pierce: Feather,
};
const names = { Rot: "Scarlet Rot" };
const storage = "graceforge-v1";
function restore() {
  try {
    const state = JSON.parse(localStorage.getItem(storage));
    if (state?.profiles?.length) return state;
  } catch {}
  const p = profile(true);
  return { profiles: [p], active: p.id };
}
function Art({ i, cls = "" }) {
  return (
    <span
      className={"art " + cls}
      style={{
        backgroundPosition: (i % 3) * 50 + "% " + Math.floor(i / 3) * 50 + "%",
      }}
    />
  );
}
function Types({ values }) {
  return values.map((t) => {
    const Icon = types[t] || Sword;
    return (
      <span className={"type " + t} key={t}>
        <Icon size={15} />
        {names[t] || t}
      </span>
    );
  });
}
function Thumb({ name }) {
  return (
    <span className="thumb" title={name}>
      <img src={byName[name].image} loading="lazy" alt={name} />
    </span>
  );
}
function Match({ b }) {
  return (
    <div className="meter" style={{ "--score": b.score * 3.6 + "deg" }}>
      <div>
        <strong>
          {b.score}
          <small>%</small>
        </strong>
        <span>Match</span>
      </div>
    </div>
  );
}
function Stat({ i, value, min, update }) {
  const [draft, set] = useState(null);
  function apply(v) {
    set(null);
    if (v !== "" && Number.isFinite(+v))
      update(Math.min(99, Math.max(min, Math.round(+v))));
  }
  return (
    <div className="stat" style={{ "--color": colors[i] }}>
      <AttributeIcon i={i} />
      <label htmlFor={"stat" + i}>
        {stats[i]}
        <span className="bar">
          <i style={{ width: value + "%" }} />
        </span>
      </label>
      <div className="stepper">
        <button
          aria-label={"Decrease " + stats[i]}
          disabled={value <= min}
          onClick={() => apply(value - 1)}
        >
          <Minus />
        </button>
        <input
          id={"stat" + i}
          inputMode="numeric"
          value={draft ?? value}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            if (/^\d{0,2}$/.test(e.target.value)) set(e.target.value);
          }}
          onBlur={() => apply(draft ?? value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.target.blur();
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              apply(value + (e.key === "ArrowUp" ? 1 : -1));
            }
          }}
        />
        <button
          aria-label={"Increase " + stats[i]}
          disabled={value === 99}
          onClick={() => apply(value + 1)}
        >
          <Plus />
        </button>
      </div>
    </div>
  );
}
function Modal({ title, close, children, wide }) {
  const ref = useRef();
  useEffect(() => {
    const d = ref.current;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={wide ? "wide" : ""}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div>
        <header>
          <h2>{title}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </header>
        <div className="content">{children}</div>
      </div>
    </dialog>
  );
}
function SearchBox({ q, set, placeholder }) {
  return (
    <label className="search">
      <Search />
      <input
        placeholder={placeholder}
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      {q && (
        <button onClick={() => set("")} aria-label="Clear search">
          <X />
        </button>
      )}
    </label>
  );
}
const normalize = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .replaceAll("-", " ");
const includes = (s, q) => normalize(s).includes(normalize(q.trim()));
function Edition({ value, onChange }) {
  return (
    <select
      className="edition"
      aria-label="Game content"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="all">All content</option>
      <option value="dlc">Shadow of the Erdtree</option>
      <option value="base">Base game</option>
    </select>
  );
}
function inEdition(x, value) {
  return value === "all" || Boolean(x.dlc) === (value === "dlc");
}
function Dlc() {
  return (
    <span className="dlc" title="Shadow of the Erdtree">
      DLC
    </span>
  );
}
function Picker({ kind, p, patch, close }) {
  const [q, set] = useState("");
  const a = areas[p.area];
  const rows =
    kind === "area"
      ? areas
      : kind === "class"
        ? classes
        : [
            { ...a, name: "General exploration", region: p.area },
            ...a.targets,
            ...bosses.filter((t) => t.region !== p.area),
          ];
  const [edition, setEdition] = useState("all");
  const visible = rows.filter(
    (r) =>
      inEdition(r, edition) &&
      includes(r.name + (r.dlc ? " DLC Shadow of the Erdtree" : ""), q),
  );
  function choose(x) {
    if (kind === "class")
      patch({
        origin: classes.indexOf(x),
        stats: p.stats.map((s, i) => Math.max(s, x.base[i])),
      });
    else if (kind === "area")
      patch({ area: x.index, target: x.index === p.area ? p.target : "" });
    else patch({ area: x.region, target: x === rows[0] ? "" : x.name });
    close();
  }
  return (
    <Modal
      title={
        {
          class: "Starting Class",
          area: "Current Area",
          boss: "Target Boss or Enemy",
        }[kind]
      }
      close={close}
    >
      {kind === "class" ? (
        <p>
          Changing class raises attributes below the new minimum. Reset stats to
          start at the class base level.
        </p>
      ) : (
        <SearchBox
          q={q}
          set={set}
          placeholder={
            kind === "boss"
              ? "Search bosses and nearby enemies"
              : "Search areas"
          }
        />
      )}
      {kind !== "class" && <Edition value={edition} onChange={setEdition} />}
      <div className="pick">
        {visible.map((x, i) => (
          <React.Fragment key={x.name + x.region + i}>
            {kind === "boss" &&
              (!i ||
                (visible[i - 1].region === p.area && x.region !== p.area)) && (
                <h4>{x.region === p.area ? a.name : "Other areas"}</h4>
              )}
            <button onClick={() => choose(x)}>
              <img
                className={kind === "class" ? "origin" : ""}
                src={x.image}
                alt=""
              />
              <span>
                {x.name} {x.dlc && <Dlc />}
                <small>
                  {kind === "class"
                    ? "Level " + level(x.base)
                    : kind === "area"
                      ? x.targets.length + " encounters"
                      : x.enemy
                        ? "Enemy"
                        : areas[x.region].name}
                </small>
              </span>
              <ChevronRight />
            </button>
          </React.Fragment>
        ))}
        {!visible.length && <p>No matches. Try a different name.</p>}
      </div>
    </Modal>
  );
}
function Character({ p, patch, open }) {
  const c = classes[p.origin];
  return (
    <aside className="panel character">
      <div className="line">
        <h2>
          <UserRound />
          Character
        </h2>
        <button
          className="icon"
          title="Reset to starting stats"
          aria-label="Reset stats"
          onClick={() => open("reset")}
        >
          <RotateCcw size={17} />
        </button>
      </div>
      <div className="classRow">
        <div>
          <h4>Starting Class</h4>
          <button className="field" onClick={() => open("class")}>
            <img className="origin" src={c.image} alt="" />
            {c.name}
            <ChevronDown />
          </button>
        </div>
        <div>
          <h4>Level</h4>
          <div className="field level">
            <img src="/i/items165.webp" alt="" />
            {level(p.stats)}
          </div>
        </div>
      </div>
      <h4 className="rule">Attributes</h4>
      {stats.map((s, i) => (
        <Stat
          key={s + p.id}
          i={i}
          min={c.base[i]}
          value={p.stats[i]}
          update={(v) =>
            patch({ stats: p.stats.map((n, j) => (i === j ? v : n)) })
          }
        />
      ))}
      <div className="detected">
        <h4>Current Build</h4>
        <strong>
          <Swords />
          {archetype(p.stats)}
        </strong>
      </div>
      <button className="primary full" onClick={() => open("profile")}>
        <Save />
        Save Profile
      </button>
    </aside>
  );
}
function Encounter({ p, open }) {
  const a = areas[p.area],
    t = targetOf(p);
  return (
    <section className="panel encounter">
      <div className="fields">
        {[
          [MapPin, "Current Area", a, "area"],
          [Skull, t.enemy ? "Target Enemy" : "Target Boss", t, "boss"],
        ].map(([Icon, label, x, key]) => (
          <div key={key}>
            <label>
              <Icon />
              {label} {key === "area" && a.dlc && <Dlc />}
            </label>
            <button className="field" onClick={() => open(key)}>
              <img src={x.image} alt="" />
              <span>
                {key === "boss" && !p.target ? "General exploration" : x.name}
              </span>
              <ChevronDown />
            </button>
          </div>
        ))}
      </div>
      <div className="weak">
        <span>{p.target ? "Weak to" : "Area picks"}</span>
        <Types values={t.good} />
        {t.bad.length > 0 && (
          <>
            <i />
            <span>Resists</span>
            <Types values={t.bad} />
          </>
        )}
      </div>
    </section>
  );
}
function Card({ b, index, onOpen, p, save }) {
  const saved = p.saved.includes(b.id);
  return (
    <article className={"panel card " + (index === 0 ? "first" : "")}>
      <button className="cardBody" onClick={onOpen}>
        <Art i={b.art} />
        <span className="ordinal">
          <b>{index + 1}</b>
        </span>
        <div className="summary">
          <div className="title">
            <h3>{b.title}</h3>
            {byName[b.id].dlc && <Dlc />}
            {index === 0 && (
              <span className="best">
                <Crown />
                Best Match
              </span>
            )}
          </div>
          <div className="meta">
            <span>{b.scale.map((i) => short[i]).join(" / ")}</span>
            <i />
            <Types values={[...new Set([...b.hit, ...b.types])].slice(0, 2)} />
          </div>
          <div className="gear">
            {b.gear.slice(0, 5).map((n) => (
              <Thumb name={n} key={n} />
            ))}
            <span className="more" title="More gear and buffs">
              +{b.gear.length - 5}
            </span>
          </div>
        </div>
        <Match b={b} />
        <ChevronRight className="next" />
      </button>
      <button
        className={"bookmark icon " + (saved ? "active" : "")}
        title={saved ? "Remove bookmark" : "Save build"}
        aria-label={(saved ? "Unsave " : "Save ") + b.title}
        onClick={() => save(b)}
      >
        <Bookmark fill={saved ? "currentColor" : "none"} />
      </button>
    </article>
  );
}
function Library({ p, toggle, bossMode, select }) {
  const [q, set] = useState(""),
    [edition, setEdition] = useState("all"),
    [group, change] = useState("all"),
    [owned, filter] = useState(false),
    [count, limit] = useState(60);
  const list = (bossMode ? bosses : items).filter(
    (x) =>
      (group === "all" || (bossMode ? String(x.region) : x.group) === group) &&
      inEdition(x, edition) &&
      includes(
        x.name +
          " " +
          (x.category || "") +
          (x.dlc ? " DLC Shadow of the Erdtree" : ""),
        q,
      ) &&
      (!owned || p.owned.includes(x.name)),
  );
  return (
    <section className="panel library">
      <div className="tools">
        <SearchBox
          q={q}
          set={set}
          placeholder={bossMode ? "Search bosses" : "Search all items"}
        />
        <Edition
          value={edition}
          onChange={(v) => {
            setEdition(v);
            if (bossMode) change("all");
            limit(60);
          }}
        />
        <select
          aria-label="Category"
          value={group}
          onChange={(e) => change(e.target.value)}
        >
          <option value="all">
            {bossMode ? "All areas" : "All categories"}
          </option>
          {(bossMode
            ? areas
                .filter((a) => inEdition(a, edition))
                .map((a) => [a.index, a.name])
            : Object.entries(groups)
          ).map(([v, n]) => (
            <option value={v} key={v}>
              {n}
            </option>
          ))}
        </select>
        {!bossMode && (
          <button
            className={"outline " + (owned ? "active" : "")}
            onClick={() => filter(!owned)}
          >
            <Backpack />
            Owned ({p.owned.length})
          </button>
        )}
      </div>
      <p>
        {list.length}{" "}
        {bossMode
          ? "bosses · Select a boss to plan for this encounter."
          : "items · Select your gear to add or remove it. Changes save automatically on this device."}
      </p>
      <div className={"grid " + (bossMode ? "bosses" : "")}>
        {list.slice(0, count).map((x) => (
          <button
            key={x.name + x.region}
            className={p.owned.includes(x.name) ? "chosen" : ""}
            onClick={() => (bossMode ? select(x) : toggle(x.name))}
          >
            <img src={x.image} loading="lazy" alt="" />
            <span>
              {x.name} {x.dlc && <Dlc />}
              <small>
                {bossMode
                  ? areas[x.region].name
                  : x.category || groups[x.group]}
              </small>
              {bossMode ? (
                <div className="meta">
                  <Types values={x.good} />
                </div>
              ) : (
                <small>
                  {x.req
                    ?.filter((r) => r.amount && r.name)
                    .map(
                      (r) => r.name.slice(0, 3).toUpperCase() + " " + r.amount,
                    )
                    .join(" · ")}
                </small>
              )}
            </span>
            {!bossMode && (p.owned.includes(x.name) ? <Check /> : <Plus />)}
          </button>
        ))}
      </div>
      {!list.length && <p>No matches. Try another search or category.</p>}
      {list.length > count && (
        <button className="outline load" onClick={() => limit(count + 60)}>
          Show more
        </button>
      )}
    </section>
  );
}
function Details({ b, p, patch, toggle, close, save }) {
  const affordable = b.needed <= level(p.stats);
  const [tab, set] = useState(0);
  function row(n) {
    const item = byName[n],
      has = p.owned.includes(n);
    return (
      <div key={n} className="item">
        <Thumb name={n} />
        <div>
          {n}
          <small>
            {{
              "White Mask":
                "Raises attack power when blood loss occurs nearby.",
              "Raptor's Black Feathers": "Strengthens jump attacks.",
              "Mushroom Crown":
                "Raises attack power when poison or rot occurs nearby.",
              "Spellblade's Pointed Hat":
                "Boosts magic damage from weapon skills.",
            }[n] ||
              item.effect ||
              item.category ||
              groups[item.group]}
          </small>
          {!has && (
            <p>
              {locations[n] || (
                <a
                  href={
                    "https://eldenring.wiki.fextralife.com/" +
                    encodeURIComponent(n).replaceAll("%20", "+")
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  View location <ExternalLink size={12} />
                </a>
              )}
            </p>
          )}
        </div>
        <button
          className={"outline " + (has ? "active" : "")}
          onClick={() => toggle(n)}
        >
          {has ? <Check /> : <Plus />}
          {has ? "Owned" : "Add"}
        </button>
      </div>
    );
  }
  return (
    <Modal wide title={b.title} close={close}>
      <div className="detailTop">
        <Art i={b.art} />
        <div>
          <h4>
            {b.score}% match · {b.scale.map((i) => short[i]).join(" / ")}
          </h4>
          <div className="meta">
            <Types values={b.types} />
          </div>
          <p>
            {b.hit.length
              ? "Favorable: " + b.hit.join(", ") + ". "
              : "No direct weakness match. "}
            {b.avoid.length
              ? "Resisted or immune: " + b.avoid.join(", ") + ". "
              : ""}
            {b.owned.length}/{b.gear.length} items owned.
          </p>
        </div>
      </div>
      <div className="subtabs">
        {[
          "Loadout",
          "Buffs",
          "Respec",
          "Missing (" + (b.gear.length - b.owned.length) + ")",
        ].map((name, i) => (
          <button
            className={tab === i ? "active" : ""}
            key={i}
            onClick={() => set(i)}
          >
            {name}
          </button>
        ))}
      </div>
      {tab === 0 && (
        <>
          <p>{b.play}</p>
          <h4>
            Core gear ·{" "}
            {b.ready
              ? "Requirements met"
              : affordable
                ? "Respec needed"
                : "Requires level " + b.needed}
          </h4>
          {b.core.map(row)}
          <h4>Talismans · equip as slots allow</h4>
          {b.talismans.map(row)}
          {b.armor.length > 0 && (
            <>
              <h4>Optional armor</h4>
              {b.armor.map(row)}
            </>
          )}
        </>
      )}
      {tab === 1 && (
        <>
          <p>
            Mix {b.tear}
            {b.id === "Carian Regal Scepter"
              ? " and Cerulean Hidden Tear"
              : ""}{" "}
            into your Wondrous Physick.{" "}
            {b.id === "Carian Regal Scepter"
              ? "Save the flask until after Terra Magicus. First,"
              : "Drink before combat, then"}{" "}
            {b.buffs.includes("Golden Vow (spell)")
              ? "cast Golden Vow with a Finger Seal."
              : "use Golden Vow on a spare dagger and swap to your main weapon."}{" "}
            {b.buffs.includes("Exalted Flesh")
              ? "Eat Exalted Flesh just before attacking for physical damage."
              : b.buffs.includes("Flame, Grant Me Strength")
                ? "Cast Flame, Grant Me Strength with a Finger Seal after switching."
                : ""}
          </p>
          {b.buffs.map(row)}
        </>
      )}
      {tab === 2 && (
        <>
          <p>
            {affordable
              ? "Same-level allocation at rune level " +
                level(p.stats) +
                ". Rebirth requires a Larval Tear at Rennala after defeating her."
              : "Reach level " +
                b.needed +
                " to meet the core requirements. These are minimums, not a same-level respec."}
          </p>
          {stats.map((n, i) => (
            <div key={n} className="allocation">
              <AttributeIcon i={i} />
              {n}
              <span>{p.stats[i]}</span>
              <ArrowRight />
              <strong>{b.next[i]}</strong>
            </div>
          ))}
          {affordable && (
            <button
              className="primary full"
              onClick={() => {
                patch({ stats: b.next });
                close();
              }}
            >
              Apply to planner
            </button>
          )}
        </>
      )}
      {tab === 3 && (
        <>
          <p>
            {b.owned.length === b.gear.length
              ? "You own this entire setup."
              : "Items not marked owned. Check these locations as you progress."}
          </p>
          {b.gear.filter((n) => !p.owned.includes(n)).map(row)}
        </>
      )}
      <button className="outline full" onClick={() => save(b)}>
        <Bookmark />
        {p.saved.includes(b.id) ? "Remove from saved builds" : "Save build"}
      </button>
    </Modal>
  );
}
function App() {
  const [state, setState] = useState(restore),
    [page, go] = useState(0),
    [modal, open] = useState(""),
    [filter, setFilter] = useState(0),
    [name, rename] = useState(""),
    [notice, tell] = useState(""),
    [menu, show] = useState(false),
    [limit, more] = useState(5),
    [error, fail] = useState(false);
  const p = state.profiles.find((x) => x.id === state.active),
    all = rank(p, filter === 4),
    close = () => open("");
  useEffect(() => {
    try {
      localStorage.setItem(storage, JSON.stringify(state));
      fail(false);
    } catch {
      fail(true);
    }
  }, [state]);
  useEffect(() => {
    if (notice) {
      let timer = setTimeout(() => tell(""), 2400);
      return () => clearTimeout(timer);
    }
  }, [notice]);
  function patch(changes) {
    setState((old) => ({
      ...old,
      profiles: old.profiles.map((x) =>
        x.id === old.active ? { ...x, ...changes } : x,
      ),
    }));
  }
  function navigate(i) {
    go(i);
    show(false);
    setFilter(0);
    more(5);
    close();
    window.scrollTo(0, 0);
  }
  const swap = (list, v) =>
    list.includes(v) ? list.filter((n) => n !== v) : [...list, v];
  function toggle(n) {
    patch({ owned: swap(p.owned, n) });
  }
  function save(b) {
    patch({ saved: swap(p.saved, b.id) });
    tell(p.saved.includes(b.id) ? "Bookmark removed" : "Build saved");
  }
  function popup(key) {
    rename(p.name);
    open(key);
  }
  const results = all.filter((b) =>
    page === 3
      ? p.saved.includes(b.id)
      : [
          true,
          p.owned.includes(b.id),
          b.ready,
          b.needed <= level(p.stats),
          byName[b.id].dlc,
        ][filter],
  );
  const detail = all.find((b) => b.id === modal);
  return (
    <>
      <header className="top">
        <div className="wrap">
          <button className="brand" onClick={() => navigate(0)}>
            <img src="/mark.svg" alt="" />
            Graceforge
          </button>
          <nav className={menu ? "open" : ""}>
            {tabs.map(([n, Icon], i) => (
              <button
                key={n}
                className={page === i ? "selected" : ""}
                onClick={() => navigate(i)}
              >
                <Icon />
                {n}
              </button>
            ))}
          </nav>
          <button className="profile" onClick={() => popup("profile")}>
            <Art i={2} />
            <span>{p.name}</span>
            <ChevronDown />
          </button>
          <button
            className="hamburger"
            aria-label="Navigation"
            onClick={() => show(!menu)}
          >
            <Menu />
          </button>
        </div>
      </header>
      <main>
        <div className="wrap">
          <section className="hero">
            <div className="eyebrow">
              <i />
              Elden Ring
              <i />
            </div>
            <h1>{tabs[page][0]}</h1>
            <p>{descriptions[page]}</p>
          </section>
          {error && (
            <p role="alert">
              Browser storage unavailable. Changes will last only for this
              session.
            </p>
          )}
          {page === 0 || page === 3 ? (
            <div className={"layout " + (page === 3 ? "saved" : "")}>
              {page === 0 && <Character p={p} patch={patch} open={popup} />}
              <div className="right">
                <Encounter p={p} open={popup} />
                <div className="line recommendations">
                  <h2>
                    {page === 0 ? "Recommended Builds" : "Your Bookmarks"}
                    <button
                      className="icon"
                      aria-label="How rankings work"
                      onClick={() => open("info")}
                    >
                      <Info size={16} />
                    </button>
                  </h2>
                  {page === 0 && (
                    <button
                      className={"outline " + (filter ? "active" : "")}
                      onClick={() => open("filter")}
                    >
                      <SlidersHorizontal />
                      {filter ? "Filtered" : "Filters"}
                    </button>
                  )}
                </div>
                {results.slice(0, limit).map((b, i) => (
                  <Card
                    key={b.id}
                    b={b}
                    index={i}
                    p={p}
                    save={save}
                    onOpen={() => open(b.id)}
                  />
                ))}
                {!results.length && (
                  <div className="panel empty">
                    <Bookmark />
                    <p>
                      {page === 3
                        ? "Bookmark a build in the planner to see it here."
                        : "No builds match this filter."}
                    </p>
                    <button className="outline" onClick={() => navigate(0)}>
                      {page === 3 ? "Build Planner" : "Clear filters"}
                    </button>
                  </div>
                )}
                {results.length > limit && (
                  <button
                    className="outline load"
                    onClick={() => more(limit + 6)}
                  >
                    Show more builds <ChevronDown />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <Library
              key={page + p.id}
              p={p}
              toggle={toggle}
              bossMode={page === 2}
              select={(x) => {
                patch({ area: x.region, target: x.name });
                navigate(0);
              }}
            />
          )}
          <footer>
            Graceforge · Unofficial Elden Ring companion{" "}
            <button onClick={() => open("info")}>About & sources</button>
          </footer>
        </div>
      </main>
      {["class", "boss", "area"].includes(modal) && (
        <Picker kind={modal} p={p} patch={patch} close={close} />
      )}
      {modal === "profile" && (
        <Modal title="Character Profiles" close={close}>
          <p>
            Your characters, gear and bookmarks save automatically in this
            browser. The first character is an editable example.
          </p>
          <h4>Profile name</h4>
          <input
            className="name"
            aria-label="Profile name"
            value={name}
            maxLength={26}
            onChange={(e) => rename(e.target.value)}
          />
          <button
            className="primary full"
            disabled={!name.trim()}
            onClick={() => {
              patch({ name: name.trim() });
              close();
              tell("Profile saved");
            }}
          >
            <Save />
            Save Profile
          </button>
          <h4>Switch character</h4>
          <div className="pick">
            {state.profiles.map((x) => (
              <button
                key={x.id}
                onClick={() => {
                  setState({ ...state, active: x.id });
                  navigate(0);
                }}
              >
                <img className="origin" src={classes[x.origin].image} alt="" />
                <span>
                  {x.name}
                  <small>
                    {classes[x.origin].name} · Level {level(x.stats)}
                  </small>
                </span>
                {x.id === p.id && <Check />}
              </button>
            ))}
          </div>
          <button
            className="outline full"
            onClick={() => {
              rename("");
              open("new");
            }}
          >
            <Plus />
            New profile
          </button>
          {state.profiles.length > 1 && (
            <button className="danger" onClick={() => open("delete")}>
              <Trash2 />
              Delete current profile
            </button>
          )}
        </Modal>
      )}
      {modal === "new" && (
        <Modal title="New Profile" close={close}>
          <h4>Character name</h4>
          <input
            className="name"
            aria-label="Character name"
            value={name}
            maxLength={26}
            onChange={(e) => rename(e.target.value)}
          />
          <p>
            Start with an empty inventory and base attributes. Select your
            starting class in the planner.
          </p>
          <button
            className="primary full"
            disabled={!name.trim()}
            onClick={() => {
              const x = { ...profile(), name: name.trim() };
              setState({ profiles: [...state.profiles, x], active: x.id });
              navigate(0);
            }}
          >
            Create profile
          </button>
        </Modal>
      )}
      {modal === "delete" && (
        <Modal title="Delete profile?" close={close}>
          <p>
            Remove {p.name} and all their gear and bookmarks from this browser?
          </p>
          <button
            className="outline full"
            onClick={() => {
              const profiles = state.profiles.filter((x) => x.id !== p.id);
              setState({ profiles, active: profiles[0].id });
              navigate(0);
            }}
          >
            Delete profile
          </button>
        </Modal>
      )}
      {modal === "reset" && (
        <Modal title="Reset attributes?" close={close}>
          <p>
            Return to the starting stats for {classes[p.origin].name}. Inventory
            and bookmarks will not change.
          </p>
          <button
            className="primary full"
            onClick={() => {
              patch({ stats: classes[p.origin].base });
              close();
            }}
          >
            Reset stats
          </button>
        </Modal>
      )}
      {modal === "filter" && (
        <Modal title="Filter Builds" close={close}>
          <div className="pick">
            {keys.map((n, i) => (
              <button
                key={i}
                onClick={() => {
                  setFilter(i);
                  more(5);
                  close();
                }}
              >
                {n}
                {filter === i && <Check />}
              </button>
            ))}
          </div>
        </Modal>
      )}
      {modal === "info" && (
        <Modal title="How rankings work" close={close}>
          <p>
            Match is a relative guide, not a damage percentage. Builds you can
            reach at your level come first. Scores weigh damage types, status
            matchups, offensive attributes, equipment requirements, owned gear
            and a preset combat rating. Resists includes immunities.
          </p>
          <p>
            Choose general exploration for area advice or a specific encounter
            for its matchup. The guide covers base-game and Shadow of the
            Erdtree encounters. Choose a DLC area, mark expansion equipment
            owned, or use the DLC build filter to discover expansion builds.
            Phase changes, upgrades, enemy defense, equip load and exact DPS are
            not simulated.
          </p>
          <p>
            Bookmarks follow your current stats and target. Extra inventory
            weapon estimates use class and base scaling, not unique skills.
          </p>
          <p>
            Catalog and thumbnails:{" "}
            <a href="https://github.com/deliton/eldenring-api">
              Elden Ring API
            </a>{" "}
            , <a href="https://roundtablehold.net/">Roundtable Hold</a>,{" "}
            <a href="https://github.com/kideuler/Elden-Ring-Calculator">
              Elden Ring Calculator
            </a>{" "}
            and{" "}
            <a href="https://eldenring.wiki.fextralife.com/">Elden Ring Wiki</a>
            . Game imagery belongs to its respective owners. Not affiliated with
            FromSoftware or Bandai Namco.
          </p>
        </Modal>
      )}
      {detail && (
        <Details
          b={detail}
          p={p}
          patch={patch}
          toggle={toggle}
          save={save}
          close={close}
        />
      )}
      {notice && (
        <div className="toast" role="status">
          <Check />
          {notice}
        </div>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
