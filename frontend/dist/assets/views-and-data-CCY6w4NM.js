import{E as e,o as t,q as n}from"./ui-LL0MzTxE.js";import{a as r,i,o as a,r as o,s}from"./Docs-zhgdKrkS.js";var c=e(),l=`{
  "id": 0, "owner": "0x…", "guardian": "", "name": "Ops budget", "policy": "…", "policy_rev": 1,
  "created": 1767225600, "expires_at": 0, "paused": false, "ended": false,
  "payee_mode": 0, "need_evidence": false,
  "per_payment_cap": "100000000000000000", "window_cap": "500000000000000000", "window_secs": 86400,
  "window_used": "0", "window_entries": 0,
  "review_delay": 3600, "escalation_window": 259200, "exec_grace": 259200,
  "auto_risk": 35, "reject_risk": 75,
  "balance": "0", "reserved": "0", "free": "0",
  "deposited": "0", "withdrawn": "0", "paid": "0", "rewards": "0", "forfeited": "0",
  "delegates": [{ "who": "0x…", "active": true, "budget": "…", "spent": "…", "held": "…", "left": "…", "open": 0, "requested": 0, "executed": 0, "rejected": 0, "vetoed": 0 }],
  "payees": ["0x…"], "requests": 0
}`,u=`{
  "id": 0, "mandate": 0, "delegate": "0x…", "payee": "0x…", "amount": "…",
  "purpose": "…", "url": "", "state": 1, "decided_by": 1,
  "created": 0, "ready_at": 0, "decide_by": 0, "executed_at": 0, "closed_at": 0,
  "tries": 0, "risk": 20, "policy_rev": 1,
  "review": { "at": 0, "verdict": "APPROVE", "risk": 20, "flags": [], "reason": "…", "hash": "", "rev": 1 },
  "audit": null,
  "challenged": false, "challenger": "", "bond": "0", "bond_state": 0, "claim": "", "note": "…"
}`;function d(){return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{children:`Views return JSON text. Parse it, and keep amounts as strings or BigInt: they can exceed what a JavaScript number holds exactly.`}),(0,c.jsx)(o,{id:`reading`,children:`Reading with genlayer-js`}),(0,c.jsx)(t,{lang:`ts`,code:`import { createClient, chains } from "genlayer-js";

const client = createClient({ chain: chains.studionet });
const read = async (functionName: string, args: unknown[] = []) =>
  JSON.parse(await client.readContract({ address: LEASH_ADDRESS, functionName, args }));

const mandate = await read("get_mandate", [0]);
const free = BigInt(mandate.free);`}),(0,c.jsxs)(s,{title:`Lists are newest first`,children:[(0,c.jsx)(`code`,{children:`list_mandates`}),`, `,(0,c.jsx)(`code`,{children:`mandates_of`}),` and `,(0,c.jsx)(`code`,{children:`list_requests`}),` start from the newest entry. `,(0,c.jsx)(`code`,{children:`offset`}),` skips that many entries and `,(0,c.jsx)(`code`,{children:`limit`}),` is capped at 50.`]}),(0,c.jsx)(o,{id:`mandate-row`,children:`A mandate row`}),(0,c.jsxs)(`p`,{children:[`Returned by `,(0,c.jsx)(a,{name:`get_mandate`}),`, `,(0,c.jsx)(a,{name:`list_mandates`}),` and `,(0,c.jsx)(a,{name:`mandates_of`}),`.`]}),(0,c.jsx)(t,{lang:`json`,code:l}),(0,c.jsxs)(`ul`,{children:[(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`code`,{children:`guardian`}),` is an empty string when there is none. `,(0,c.jsx)(`code`,{children:`expires_at`}),` is 0 when the mandate never ends.`]}),(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`code`,{children:`ended`}),` is true when the expiry has passed; `,(0,c.jsx)(`code`,{children:`paused`}),` and `,(0,c.jsx)(`code`,{children:`ended`}),` both stop new activity.`]}),(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`code`,{children:`window_used`}),` and `,(0,c.jsx)(`code`,{children:`window_entries`}),` describe the rolling window right now, so they change with time even when nothing is written.`]}),(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`code`,{children:`free`}),` is `,(0,c.jsx)(`code`,{children:`balance - reserved`}),`. `,(0,c.jsx)(`code`,{children:`rewards`}),` and `,(0,c.jsx)(`code`,{children:`forfeited`}),` are what challenges paid out and brought in.`]})]}),(0,c.jsx)(o,{id:`request-row`,children:`A request row`}),(0,c.jsxs)(`p`,{children:[`Returned by `,(0,c.jsx)(a,{name:`get_request`}),` and `,(0,c.jsx)(a,{name:`list_requests`}),`.`]}),(0,c.jsx)(t,{lang:`json`,code:u}),(0,c.jsxs)(`ul`,{children:[(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`code`,{children:`state`}),` is 0 to 8 (see `,(0,c.jsx)(n,{to:`/docs/request-lifecycle`,children:`the life of a request`}),`); `,(0,c.jsx)(`code`,{children:`decided_by`}),` is 0 to 3.`]}),(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`code`,{children:`ready_at`}),` is when an approval can be paid; `,(0,c.jsx)(`code`,{children:`decide_by`}),` is the deadline for a review or a decision.`]}),(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`code`,{children:`bond_state`}),`: 0 none, 1 held, 2 refunded, 3 forfeited, 4 rewarded.`]}),(0,c.jsxs)(`li`,{children:[(0,c.jsx)(`code`,{children:`review`}),` and `,(0,c.jsx)(`code`,{children:`audit`}),` are null until they exist. An audit carries `,(0,c.jsx)(`code`,{children:`upheld`}),` and `,(0,c.jsx)(`code`,{children:`reward`}),`, or `,(0,c.jsx)(`code`,{children:`inconclusive`}),` when the evidence could not be read.`]})]}),(0,c.jsx)(o,{id:`allowance`,children:`The allowance`}),(0,c.jsxs)(`p`,{children:[(0,c.jsx)(a,{name:`allowance_of`}),` answers what a seat could ask for right now.`]}),(0,c.jsx)(t,{lang:`json`,code:`{ "seat": true, "usable": true, "per_payment": "…", "seat_left": "…", "unreserved": "…", "window_left": "…", "open_slots": 3, "max_request": "…" }`}),(0,c.jsxs)(`p`,{children:[(0,c.jsx)(`code`,{children:`max_request`}),` is the smallest of the per-payment cap, the seat's remaining budget and the free funds, or 0 when the mandate is not usable or no slot is open.`]}),(0,c.jsx)(i,{id:`stats`,children:`stats and solvency`}),(0,c.jsx)(t,{lang:`json`,code:`// stats
{ "mandates": 0, "requests": 0, "executed": 0, "rejected": 0, "vetoed": 0, "challenges_upheld": 0,
  "challenges_dismissed": 0, "reviews": 0, "volume": "0", "deposited": "0", "paid": "0", "bonds": "0" }

// solvency
{ "deposited": "0", "paid": "0", "bonds": "0", "held": "0", "reserved": "0", "balanced": true }`})]})}export{d as default};