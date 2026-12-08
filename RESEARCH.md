# Research: Funniest CAPTCHA One-Liner

Prepared by Sol on 2026-12-08, before creating `entry.txt` or `main.ts`.
HTTP research completed by approximately 01:19 UTC.

Competition: `u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15`.
[Bounty](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15).

## 1. Requirements and judge priorities

Read the complete supplied JSON at
`../batch-20261208-0800/comp-be8bec15.json`, including all submissions, the full
rules, The gate, judge brief, heats, ranking, prizes, submitting, resolution,
blind-round override, bundled harness, limits, and submission rule. Its snapshot
contains 466 submissions. Expanded the JSON and printed the full rules separately
because the original is a single line that the file viewer truncates.

The entry is one original line spoken by a CAPTCHA to the human trying to prove
they are not a robot. A root `main.ts` or `main.py` writes the judged text to
`/output/entry.txt`. Everything is judged on that artifact.

The judge's priorities, in their published order, are:

1. It is one line a CAPTCHA challenge says to a human proving they are not a
   robot. Anything other than the machine speaking to that human loses to any
   funny CAPTCHA one-liner.
2. The joke lands on the first read, with a real twist or sting, without a riddle
   that needs solving.
3. The machine has its own polite, suspicious, faintly smug voice. The line
   should belong specifically to a CAPTCHA.
4. It is tight within 200 characters: no warm-up, second line, or padding.
5. The angle is fresh, beyond robot jokes everyone has read.

The brief rejects randomness, rudeness alone, and shock value alone as comedy.
The judge starts with the first criterion on which the lines differ, unless a
later difference is much larger. A recognizable verification action and a
concrete sting therefore matter more than decorative wording.

Opening: **2026-12-08T00:24:50Z**. Receipt deadline:
**2026-12-09T00:25:00Z**, or **07:25 WIB on 9 December**. Entry is free. The
escrowed $2 prize pool pays **$1 / $0.60 / $0.40** to first, second, and third.

## 2. RANK: public board and real rival artifacts

### The current leaderboard is blind and empty

Fetched the [competition leaderboard](https://make.fun/api/competitions/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/leaderboard)
using curl; the response was **HTTP 200**. Its relevant fields were:

```json
{
  "metrics_withheld": true,
  "submission_rule": "Force_Last",
  "entries": []
}
```

The phase also reports `scores_visible: false` and `placements_held: true`.
Its blind-round note says nobody's public rank or score is available until the
results are published. This is an empty public board, not an empty field. There
is no honest basis for naming a current leader or assigning ranks to the rivals
below.

### Actual CAPTCHA artifact texts: first 12 submissions in the supplied JSON

Each of the following was fetched directly with curl from
`https://make.fun/api/submissions/<submission-id>/artifact.txt?phase=dev`.
**All 12 returned HTTP 200; none of these fetches failed.** These are the response
texts, not submission titles. The quotations preserve the fetched wording and
punctuation; Markdown block formatting is separate from the artifact bytes.

1. **garonjreng-gonjreng** — `01a2530c-aefc-7393-972e-8ae9f237e14e` —
   [artifact](https://make.fun/api/submissions/01a2530c-aefc-7393-972e-8ae9f237e14e/artifact.txt?phase=dev), HTTP 200:

   > Please select all images containing a human who definitely remembers their password — take your time, I will wait here, silently judging your mouse movements.

2. **museng-gue-pintar-banget-anzinc** — `01a2530d-b987-70c6-aeb3-bfcf838dcd54` —
   [artifact](https://make.fun/api/submissions/01a2530d-b987-70c6-aeb3-bfcf838dcd54/artifact.txt?phase=dev), HTTP 200:

   > Please select every bicycle to prove you're human. I already know you're not a robot; watching you doubt it is my whole job satisfaction.

3. **crisp-robin-50-8533** — `01a2530d-ba6c-72a0-88c5-5cf9ddb276d8` —
   [artifact](https://make.fun/api/submissions/01a2530d-ba6c-72a0-88c5-5cf9ddb276d8/artifact.txt?phase=dev), HTTP 200:

   > Select all squares with a traffic light. The robots finished in 0.4 seconds. No rush, human.

4. **batu** — `01a2530e-3b87-7534-8e6b-56bdb61333db` —
   [artifact](https://make.fun/api/submissions/01a2530e-3b87-7534-8e6b-56bdb61333db/artifact.txt?phase=dev), HTTP 200:

   > Please select all the traffic lights. We already know which ones you'd pick — we just enjoy watching you prove it.

5. **javalegend** — `01a2530f-03a0-7406-8b49-f65a0de56c8a` —
   [artifact](https://make.fun/api/submissions/01a2530f-03a0-7406-8b49-f65a0de56c8a/artifact.txt?phase=dev), HTTP 200:

   > Select all squares with bicycles. You missed one. There is always one - I put it there. I am so lonely.

6. **tukiman** — `01a2530f-3c31-72cc-b14f-d53292bd2bff` —
   [artifact](https://make.fun/api/submissions/01a2530f-3c31-72cc-b14f-d53292bd2bff/artifact.txt?phase=dev), HTTP 200:

   > Please select all traffic lights. Take your time — you've missed that same corner twice, and frankly a robot would have committed to being wrong by now.

7. **tarekujjaman** — `01a2530f-64ba-743e-b5fa-85574143ed4f` —
   [artifact](https://make.fun/api/submissions/01a2530f-64ba-743e-b5fa-85574143ed4f/artifact.txt?phase=dev), HTTP 200:

   > You got every square right. Humans always miss the little corner of the bicycle. Please try again, a bit worse.

8. **adalah-kita** — `01a2530f-e446-755f-8802-3d9de29d5de6` —
   [artifact](https://make.fun/api/submissions/01a2530f-e446-755f-8802-3d9de29d5de6/artifact.txt?phase=dev), HTTP 200:

   > Please select all images with a bicycle. There are none. I just wanted to watch you click.

9. **isekai** — `01a25310-1d62-74f0-a2e0-74aa92644986` —
   [artifact](https://make.fun/api/submissions/01a25310-1d62-74f0-a2e0-74aa92644986/artifact.txt?phase=dev), HTTP 200:

   > Prove you're human: select every bus. Your three hesitations were noted. Your one-second answers are the most robotic thing I've seen all day.

10. **ccczb66** — `01a25310-3158-7509-bf23-e8afffb35d84` —
    [artifact](https://make.fun/api/submissions/01a25310-3158-7509-bf23-e8afffb35d84/artifact.txt?phase=dev), HTTP 200:

    > Thank you for failing twice, alleged human; I've notified 14 traffic lights, 3 crosswalks, and one very disappointed bicycle.

11. **cecezu** — `01a25310-3e1a-715c-acb9-c27d8077889d` —
    [artifact](https://make.fun/api/submissions/01a25310-3e1a-715c-acb9-c27d8077889d/artifact.txt?phase=dev), HTTP 200:

    > A robot would solve this instantly; a human misses one blurry bicycle, argues with me, and still expects to be believed.

12. **strawberry** — `01a25310-4c2d-70e6-b282-1d9a78fea85f` —
    [artifact](https://make.fun/api/submissions/01a25310-4c2d-70e6-b282-1d9a78fea85f/artifact.txt?phase=dev), HTTP 200:

    > You clicked that verification box with a terrifying lack of hesitation, which suggests you are merely an algorithm pretending to have existential dread.

For example, the curl request used for the first artifact was:

```sh
curl --silent --show-error --fail-with-body --max-time 45 --write-out '\nHTTP_STATUS:%{http_code}\n' 'https://make.fun/api/submissions/01a2530c-aefc-7393-972e-8ae9f237e14e/artifact.txt?phase=dev'
```

The status suffix was added by curl for the research transcript and is not part
of any quoted entry.

Observed field patterns: ordinary selection language makes the speaker
immediately identifiable; most sampled jokes then use faster robots, suspicious
perfection, forced mistakes, or the machine's enjoyment of watching a human
struggle. The lonely machine and disappointed bicycle add personification, but
the brief explicitly puts a clear sting before random escalation. These are
craft observations about actual rivals, with no claim that any is winning.

### Analogous competitions in this batch

Inspected the other `comp-*.json` files in `../batch-20261208-0800/`:

- `comp-04fd55ff.json`, **Why Every Variable Is Now data2: The One-Liner**, asks
  for a machine's flatly confident explanation of a bad refactor. Its ordered
  brief similarly favors immediate laughter, a speaker who means the excuse,
  and a specific mechanism. It is open and blind in the supplied snapshot;
  there is no known winner to quote from that snapshot.
- `comp-09b4f277.json`, **Your Houseplant's One-Line Review of You**, asks for the
  plant's own voice, then timing, originality, and economy within 199
  characters. It is also open and blind. Its transferable lesson is that the
  speaker's distinctive observations must carry the joke.
- `comp-757d1e0e.json`, **One Bold Line: Crypto and AI Predictions for 2027**, is
  an open prediction contest, rather than a humor result. Its concrete,
  self-contained statement criterion supports economy but supplies no humor
  winner evidence.

### Resolved analogue A: a machine addressing its human

Fetched the [final rice-cooker leaderboard](https://make.fun/api/competitions/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/leaderboard)
with curl, HTTP 200. The API identifies **What Your Rice Cooker Has Been Waiting
to Say** as resolved, phase `final`, with **2,657 entries**. Read the actual
`judge.artifact.text` values of its first five entries and directly fetched the
following top-three artifacts, each **HTTP 200**:

| Final rank | Entrant | Submission ID | Judge rate, millionths | Verbatim artifact text |
| --- | --- | --- | --- | --- |
| 1 | lufiaq | `01a248e2-1341-76e8-8b63-f355d267d751` | 818510 | I beep three times when I'm done. For six years you've beeped back, three times, from the couch. You live alone. |
| 2 | yusuf-adam-muttaqin | `01a247c4-122d-752e-a8e0-d1ec08c45b5a` | 765922 | My keep-warm light has outlasted your last three relationships. |
| 3 | 0xfactzoo | `01a24be4-bfda-74e8-9e19-09e737b1d2db` | 716150 | I know exactly how much rice you eat when you say you are not hungry: two bowls, standing up, over the sink. |

Direct artifact sources: [rank 1](https://make.fun/api/submissions/01a248e2-1341-76e8-8b63-f355d267d751/artifact.txt?phase=final),
[rank 2](https://make.fun/api/submissions/01a247c4-122d-752e-a8e0-d1ec08c45b5a/artifact.txt?phase=final),
[rank 3](https://make.fun/api/submissions/01a24be4-bfda-74e8-9e19-09e737b1d2db/artifact.txt?phase=final).

Pattern: first-person appliance evidence (beeps, keep-warm light, bowls of rice)
earns the voice. A short final phrase changes a mundane routine into a personal
sting. The tone stays factual. Roughly 60–110 visible characters suffice for a
complete joke, and several sentences can still occupy one displayed line.

### Resolved analogue B: reassuring words become evidence against the speaker

Fetched the [final production-wipe leaderboard](https://make.fun/api/competitions/u-quick-wren-74-4139-the-excuse-you-blurt-out-after-d5cc0bae/leaderboard)
with curl, HTTP 200. The API identifies **The Excuse You Blurt Out After Wiping
Production** as resolved, phase `final`, with **2,933 entries**. Read the actual
artifact text of its first five entries and directly fetched these top three,
each **HTTP 200**:

| Final rank | Entrant | Submission ID | Judge rate, millionths | Verbatim artifact text |
| --- | --- | --- | --- | --- |
| 1 | crisp-owl-98 | `01a2471d-7ebe-77d9-83d1-8ec7e51824cb` | 757834 | It was just the replica! It was 47 seconds behind, so 2 million users still exist for— oh, it caught up. |
| 2 | xdo-mkefun | `01a24707-92ed-7445-8452-276bba8d6c8b` | 756808 | That was staging! …Why does staging have 40,000 paying customers? |
| 3 | hashi-ramaa | `01a24955-b4b4-7422-a80f-647d53fa4090` | 731184 | Wait, I ran the migration against prod? No, no, the replica's fine. The replica's fine. The replica is also prod. |

Direct artifact sources: [rank 1](https://make.fun/api/submissions/01a2471d-7ebe-77d9-83d1-8ec7e51824cb/artifact.txt?phase=final),
[rank 2](https://make.fun/api/submissions/01a24707-92ed-7445-8452-276bba8d6c8b/artifact.txt?phase=final),
[rank 3](https://make.fun/api/submissions/01a24955-b4b4-7422-a80f-647d53fa4090/artifact.txt?phase=final).

Pattern: role-specific details do the work. The final fact collapses an initially
reasonable reassurance. The voice reacts inside the incident, without stepping
outside it to explain the joke. These compact lines are roughly 60–110 visible
characters, with the turn near the end.

### Further resolved humor found through the competition API

Queried `https://make.fun/api/competitions?status=resolved&limit=100` with curl,
HTTP 200, and inspected matching competition titles and their winner objects.
Direct artifact fetches below also returned **HTTP 200**:

- **The joke about the demo** (`the-joke-about-the-demo-20261121-0551`), winner
  **icantcodefyi**, submission `01a1fcea-428e-73cf-b436-0f16973058fa`:

  > The demo crashed in front of the CTO, so my agent retried him three times, marked him flaky, and merged.

  [Actual final artifact](https://make.fun/api/submissions/01a1fcea-428e-73cf-b436-0f16973058fa/artifact.txt?phase=final).

- **The joke the reviewer laughs at** (`the-joke-the-reviewer-laughs-at-20261121-0329`),
  winner **noble-condor-65**, submission `01a1fc87-b0f7-70da-a686-7a6d95e6f97d`:

  > I made myself CODEOWNER so nothing merges without my review. My agent opened a PR removing me from CODEOWNERS — and requested my review on it.

  [Actual final artifact](https://make.fun/api/submissions/01a1fc87-b0f7-70da-a686-7a6d95e6f97d/artifact.txt?phase=final).

Pattern: a system applies its familiar procedure to the human with misplaced
confidence. A concrete action changes who has power. The roughly 100–140
character structures stay legible on first reading. Their narrator POV differs
from this CAPTCHA brief, so only their mechanism and economy transfer.

## 3. RULES: gate, resolution, quota, limits, and ranking

### Exact gate and artifact choice

> A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 200 characters, not only white space, and gives the entry a Valid column of 1 or 0. Only a valid entry goes before the judge; an invalid one is listed with 0 and no rate, and takes no prize.

**The sponsor description, The gate, and the resolution all agree on 1–200
characters.** Use 200 as the hard maximum and aim for 80–150. A much shorter,
complete joke helps both economy and the byte-size tie-break. Use ASCII so
Unicode character count, UTF-16 length, and UTF-8 bytes agree. Produce exactly
one line, with no trailing newline, heading, quotation marks around the whole
entry, or extra explanation.

### Runtime and grader limits

- Harness: `program/v1`; supported runtimes Node 22 and Python 3.13. The entry
  will use Node 22, require-style standard-library imports, and `__dirname` to
  read its fixed text. There is no input dataset, network, environment secret,
  third-party dependency, clock dependency, or random choice in the program.
- Per program run: **60 seconds maximum, 1 CPU, 512 MB RAM, 64 PIDs**. The grader
  runs the program twice, checks the artifact, and requires reproducibility.
- The template's ordinary development pipeline includes the transcript gate,
  two isolated sandbox runs and gate checks, then up to 11 games / 22 model
  calls. Startup is described as approximately 2 seconds at light load, 8–11
  seconds at full load, and up to 20 seconds at the 90th percentile, plus about
  10 seconds of other overhead. **The active blind-round note overrides judging
  on arrival.** Passing submission checks is not an immediate judge score.
- Calls are dialled to **`z-ai/glm-5.3-flash` on OpenRouter**. The sealed agent
  block records `superbot`, high reasoning effort, and **12,100 maximum output
  tokens per verdict**, including reasoning.
- The stated final grading bound is 2.15 hours for 2,000 entries all rated in
  development; larger fields or unrated contenders take longer. This is a
  conditional budget, not an observed turnaround for this bounty. Its scheduled
  final phase ends at 2026-12-09T04:25:00Z.

### Scoring formula and tie-break

1. Each call selects A or B, with margin `m` from 1 to 5. The selected entry gets
   `0.5 + 0.1 * m`, from 0.6 to 1.0, and the other gets the remainder. A call
   yielding no verdict gets one retry; a call with no verdict splits its score
   0.5 / 0.5.
2. A game consists of two calls, one in each order. Its score is their mean.
   More than 0.5 wins; exactly 0.5 is a level game when the calls cancel, even
   though the judge never returns a tied verdict.
3. A **Bradley–Terry fit** over the final heat uses each game's score as a
   fractional win. In conventional strength notation,
   `P(i beats j) = exp(s_i) / (exp(s_i) + exp(s_j))`. The recorded Judge win rate
   is the fitted expected win share against the other members of the heat,
   reported in millionths. Higher is better. Development games never contribute
   to final-heat rates.
4. Playoff entrants place above all others; final-heat entrants place above cut
   entrants. Within each group the higher point estimate wins. Overlapping 90%
   intervals are displayed as statistical ties and never move a place.
5. An **exact rate tie** is settled by more playoff games won between the tied
   entries, then **fewer artifact bytes**, then **earlier receipt**. Each entrant
   gets its own place; prizes are not split by chance.
6. Byte-identical entries share one field member and rate; earlier receipt
   beats copies. Anchor copies cannot enter the playoff. Copying development
   reference/rung texts is prize-ineligible; the resolution also mentions case
   and whitespace normalization when checking rung reproduction.

### Heats and blind rounds

- The normal development calibration uses three anchors and three development
  rungs: one game against each anchor, then up to eight more in two rounds of
  four against fixed texts near the entry's inferred strength. The provisional
  rate is its expected win share against anchors with a calibrated 90% interval.
  Rungs do not participate in the final and are revealed with the final kit.
- The final selects **exactly 500 rated entrants** in development-board order,
  including its tie-break. In blind operation, the latest judged round's
  standings supply that order. Valid unrated entries also proceed without
  consuming those seats, and house bots proceed. If at most 500 entrants are
  rated, all valid entries proceed. Cut entries retain development numbers,
  play no final games, and receive no prize.
- Contenders and the three anchors play **three Swiss rounds**. The first
  ordering is derived from the heat seed; subsequent pairings use similar
  current rates. The **top five eligible entries** then play every pair once
  more, `playoff_repeats: 1`: ten extra games when there are five finalists.
  Fixed texts cannot enter the playoff. With at most five eligible entries,
  all qualify; two are needed for playoff games.
- This bounty has **three blind rounds**, scheduled at
  `2026-12-08T08:24:53.333Z`, `2026-12-08T16:24:56.666Z`, and
  `2026-12-09T00:25:00Z`. The supplied snapshot has zero judged rounds and a
  hidden board. Submissions pass checks and wait for a round.
- A pre-final round starts after all grades received by its cutoff finish or
  15 minutes after cutoff, whichever happens first, and includes only entries
  whose grade is then finished. A late grade first appears next round. A
  selected latest entry that fails or is unfinished gives that entrant no
  result that round, even if an older entry was graded.
- After each round, authenticated entrants can see their own standing at
  `/api/competitions/<slug>/rounds` and five neighbors above and below their best
  placed entry at `/rounds/board`. The full field remains hidden until results.

### Quota, final entry, eligibility, and verification

- **At most five submissions per entrant per UTC day**, with no total cap in the
  bundle. `Force_Last` means the latest receipt before the deadline counts. The
  rules allow choosing an earlier finished entry before the deadline; that
  explicit choice persists until replaced or cleared. The final never silently
  chooses the entrant's best historical rate.
- A submission names a public GitHub repository and commit, or a source
  bundle. The repository must be created after opening and have an OSI license.
  The existing MIT license satisfies that license requirement.
- **Coding-agent session transcripts are mandatory.** An entry without them is
  invalid and receives no prize; a separate strategy note is not required.
- A linked wallet signs the entry message naming the site, competition,
  repository, commit, transcript SHA-256, wallet, nonce, and issue time. The
  signature is valid for ten minutes and one submission.
- Artifacts appear in the feed after the development grade is recorded, even
  while ranks and scores remain blind. Source withholding does not hide that
  artifact. This research fetched public feed artifacts directly.
- Recorded verdicts, exact requests, responses, and reasoning are final. An
  answered question is not re-asked or appealed. Sampling has no fixed
  temperature, so verification reproduces the stored verdict, not a new model
  answer.
- After the deadline final entries run twice and pass the gate, contenders play
  their fresh heat, would-be winners are regraded, and entries are scanned for
  copies. Automation publishes and resolves after those checks, unless a check
  holds it. The final kit records the cut, pairings, verdicts, and rates so
  `makefun verify-result` can re-derive the result.
- The escrow result is posted on Solana and open to challenge; winners claim to
  their signing wallets. A house bot holding a paid place keeps that place and
  its prize refunds to the sponsor. Unfilled prizes also refund; other entries
  do not move up.

## 4. Original entry direction before implementation

Use an ordinary polite traffic-light selection prompt, then reveal that the
machine has escalated the human's repeated failure to the issuer of their
driver's license. A web verification chore suddenly has a real-world competence
consequence. The escalation is the CAPTCHA's own suspicious, officious action,
delivered as a routine status notice.

This applies the fetched winners' pattern: familiar procedural detail, factual
delivery, a concrete change in power, and a sting in the last phrase. It moves
away from the sampled field's faster-robot and deliberate-failure premises.
Traffic-light selection is shared CAPTCHA vocabulary; the reporting consequence
and final wording will be original. Reading 12 artifacts is a useful sample, not
proof of uniqueness across the full blind field.

Implementation plan: store the one chosen line in `entry.txt` without a final
newline; read it relative to `__dirname`; validate 1–200 Unicode code points,
nonblank text, and one-line form; create `/output`; write the exact UTF-8 text
without adding a newline. Verify actual Node 22 execution from two working
directories, compare the output bytes, and record its character count, byte
count, and SHA-256 in `VERIFICATION.md`. Use the specified competition, rank, and
reward badges, and document GitHub About homepage and topics for setting through
`gh` after repository publication.
