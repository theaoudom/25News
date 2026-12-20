import type { Article, ArticleSource, CategorySlug } from '@/domain/entities/Article';
import { getAuthor } from './authors';
import { slugify, stripHtml, truncate, estimateReadTime } from '@/shared/utils/text';

/**
 * Raw authoring shape — compact so editorial content stays readable. The
 * `build()` mapper derives slug, read-time and updated date and resolves the
 * author, producing fully-formed domain `Article` objects.
 */
interface RawArticle {
  id: string;
  slug?: string;
  title: string;
  summary?: string;
  category: CategorySlug;
  categoryLabel: string;
  body: string;
  secondaryImageUrl?: string;
  secondaryBody?: string;
  imageUrl: string;
  imageAlt?: string;
  imageCredit?: string;
  authorId: string;
  publishedAt: string; // ISO 8601
  updatedAt?: string;
  tags?: string[];
  sources?: ArticleSource[];
  isBreaking?: boolean;
  isFeatured?: boolean;
  isTrending?: boolean;
  isWorldCup?: boolean;
}

function build(raw: RawArticle): Article {
  const summary = raw.summary?.trim() || truncate(stripHtml(raw.body), 180);
  return {
    id: raw.id,
    slug: raw.slug || slugify(raw.title),
    title: raw.title,
    summary,
    category: raw.category,
    categoryLabel: raw.categoryLabel,
    body: raw.body,
    secondaryImageUrl: raw.secondaryImageUrl,
    secondaryBody: raw.secondaryBody,
    imageUrl: raw.imageUrl,
    imageAlt: raw.imageAlt || raw.title,
    imageCredit: raw.imageCredit,
    author: getAuthor(raw.authorId),
    publishedAt: raw.publishedAt,
    updatedAt: raw.updatedAt || raw.publishedAt,
    readTimeMinutes: estimateReadTime(raw.body + (raw.secondaryBody || '')),
    tags: raw.tags || [],
    sources: raw.sources || [],
    isBreaking: raw.isBreaking,
    isFeatured: raw.isFeatured,
    isTrending: raw.isTrending,
    isWorldCup: raw.isWorldCup,
  };
}

const RAW: RawArticle[] = [
  {
    id: 'home-article-1107',
    sources: [
      {
        publisher: 'Liverpool FC',
        title: 'Diogo Jota: 1996-2025',
        url: 'https://www.liverpoolfc.com/news/diogo-jota-1996-2025',
        note: 'The club\'s official announcement and tribute',
      },
      {
        publisher: 'CNN',
        title: 'Diogo Jota: What we know about the death of the Liverpool soccer star and his brother',
        url: 'https://www.cnn.com/2025/07/04/sport/diogo-jota-death-what-we-know-spt',
        note: 'Details of the crash confirmed by Spanish authorities',
      },
      {
        publisher: 'Al Jazeera',
        title: 'Diogo Jota: What happened to the Liverpool and Portugal football star?',
        url: 'https://www.aljazeera.com/sports/2025/7/3/diogo-jota-what-happened-to-the-liverpool-and-portugal-football-star',
        note: 'Career record and reaction across the game',
      },
    ],
    title: 'Liverpool football star Diogo Jota killed in car crash',
    category: 'football',
    categoryLabel: 'Football',
    authorId: 'elvis',
    publishedAt: '2025-07-03T08:00:00Z',
    isTrending: true,
    tags: ['Football', 'Liverpool', 'Premier League'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Diogo_Jota_2025.jpg',
    imageAlt: 'Diogo Jota arriving at Craven Cottage before Fulham v Liverpool in April 2025',
    imageCredit: 'Photo by Timmy96 via Wikimedia Commons (CC0 public domain)',
    summary:
      'Liverpool and Portugal forward Diogo Jota has died following a car accident in northwestern Spain. He was 28.',
    body: `
      <p>Liverpool and Portugal forward Diogo Jota has died following a car accident in the early hours of Thursday near Zamora, in northwestern Spain. He was 28. His brother, André Silva, also died in the crash. The football world has reacted with shock and grief to the loss of a player admired as much for his character as for his goals.</p>
      <h2>What Happened</h2>
      <p>According to Spanish authorities, the vehicle the brothers were travelling in left the A-52 road near Palacios de Sanabria. Early reports indicated that a tyre may have failed while the car was overtaking. Both men were pronounced dead at the scene; no other vehicles were involved, and an official investigation into the cause is ongoing. Out of respect for the families, 26News is reporting only details confirmed by the authorities.</p>
      <h2>A Career of Quiet Excellence</h2>
      <p>Jota built his reputation as one of the Premier League's most intelligent and reliable forwards. After impressing at Wolverhampton Wanderers, he joined Liverpool in 2020 and quickly became a key figure under Jürgen Klopp, known for his sharp movement, two-footed finishing and a knack for decisive goals in big moments. He won major honours at Anfield and was a regular for the Portugal national team, contributing to their Nations League success and featuring at major international tournaments.</p>
      <h2>Tributes</h2>
      <p>Clubs, team-mates and supporters across the game paid tribute to a player widely described as humble and hard-working — a family man whose warmth off the pitch was as notable as his quality on it. The tragedy came only days after Jota had married his long-time partner, Rute Cardoso, with whom he had three children, deepening the sense of loss felt by those who knew him.</p>
      <h2>Honours and Achievements</h2>
      <p>Jota's career was decorated at the highest level. After earning his move to the Premier League with Wolverhampton Wanderers, he joined Liverpool in 2020 and won major honours during his time at Anfield, contributing goals and energy to one of the most successful periods in the club's modern history. With Portugal he was part of the squad that lifted the UEFA Nations League, and he represented his country at major international tournaments — a reflection of the standing he had earned in the game.</p>
      <h2>A Distinctive Kind of Forward</h2>
      <p>What set Jota apart was not raw pace or power but intelligence, timing and a striker's instinct for the decisive moment. He was equally comfortable leading the line or drifting to the left, and managers valued his willingness to press, track back and do the unglamorous work that top teams demand. Supporters warmed to a forward who so often delivered when it mattered most, turning half-chances into goals and lifting his team-mates in the biggest matches. He had a particular reputation for scoring in tight games and against major rivals, the kind of contributions that rarely show up fully in a season's statistics but win the trust of managers and fans alike. It was that blend of end product and selflessness that made him so difficult to replace.</p>
      <h2>A Life Beyond Football</h2>
      <p>Away from the pitch, Jota was widely described as modest, grounded and devoted to his family. His death came only days after his wedding, and he leaves behind his wife and their three young children — a detail that made the loss all the more profound for those who followed his career and for the wider football community that mourned him. Tributes from across the game spoke as warmly of the person as of the player.</p>
      <h2>Remembering Diogo Jota</h2>
      <p>Beyond the statistics, Jota will be remembered for the joy he brought to the game and the respect he earned throughout it. Our thoughts are with his family, friends, team-mates and supporters at Liverpool, Wolves and the Portugal national team.</p>`,
  },
  {
    id: 'home-article-1',
    // Slug pinned: the headline was rewritten for originality after it was
    // found to duplicate the wording used by another outlet, but the URL predates
    // and is already indexed.
    slug: 'liverpool-finalising-deal-for-leverkusen-s-wirtz',
    sources: [
      {
        publisher: 'Liverpool FC',
        title: 'Liverpool agree signing of Florian Wirtz from Bayer Leverkusen',
        url: 'https://www.liverpoolfc.com/news/liverpool-agree-signing-florian-wirtz-bayer-leverkusen',
        note: 'The club\'s official confirmation of the transfer',
      },
      {
        publisher: 'Sky Sports',
        title: 'Liverpool sign Bayer Leverkusen playmaker for fee of £116m',
        url: 'https://www.skysports.com/football/news/11095/13377022/florian-wirtz-transfer-news-liverpool-sign-bayer-leverkusen-playmaker-for-fee-of-116m',
        note: 'Source for the £100m guaranteed fee and £116m total package',
      },
      {
        publisher: 'Premier League',
        title: 'Liverpool sign Wirtz from Bayer Leverkusen',
        url: 'https://www.premierleague.com/en/news/4323655/liverpool-sign-wirtz-from-bayer-leverkusen',
        note: 'League confirmation and player background',
      },
    ],
    title: 'Liverpool’s club-record move for Florian Wirtz, and the £116m question behind it',
    category: 'football',
    categoryLabel: 'Football',
    authorId: 'elvis',
    publishedAt: '2025-06-11T09:00:00Z',
    isTrending: true,
    tags: ['Football', 'Transfers', 'Premier League', 'Liverpool'],
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Florian_Wirtz_04012026_%283%29_%28extracted%29.jpg/1280px-Florian_Wirtz_04012026_%283%29_%28extracted%29.jpg',
    imageAlt: 'Florian Wirtz playing for Liverpool against Fulham in January 2026',
    imageCredit: 'Photo by Timmy96 via Wikimedia Commons (CC0 public domain)',
    body: `
<p>Liverpool have completed the signing of Bayer Leverkusen playmaker Florian Wirtz in a deal that ranks among the most expensive in British football history. The Germany international arrives at Anfield as the centrepiece of the club's rebuild, having chosen the Premier League champions ahead of interest from several of Europe's biggest sides.</p>
<h2>A Club-Record Move</h2>
<p>The transfer is structured around a guaranteed fee of around £100m, with a further package of add-ons that could take the total towards £116m depending on performance and team success. Either way, it comfortably surpasses Liverpool's previous record outlay — the £75m spent on captain Virgil van Dijk in 2018 — and cements Wirtz's status among the most valuable players in the world.</p>
<p>For Liverpool, the size of the commitment reflects both the player's rare talent and the competitive market for elite attacking midfielders, a position where genuine world-class options are scarce and fiercely contested.</p>
<h2>Why Liverpool Pushed So Hard</h2>
<p>Wirtz had made it clear that his preference was a move to Anfield, even with rival clubs circling. Liverpool submitted a series of formal bids before agreement was reached, with the final negotiations focused on the structure of the deal and the value and achievability of the add-ons. Leverkusen, who had developed Wirtz into one of the continent's most coveted young players, drove a hard bargain for a footballer they were reluctant to lose.</p>
<h2>What He Brings</h2>
<p>Still in his early twenties, Wirtz is regarded as one of the finest creative midfielders of his generation. He made his Leverkusen debut as a teenager and went on to score and create goals prolifically, playing a leading role in the club's domestic success. A left-footed attacking midfielder blessed with close control, vision and an eye for goal, he operates in the spaces between midfield and attack — precisely the kind of creator who can unlock deep-lying defences.</p>
<p>At Liverpool he is expected to add a new dimension to the attack, linking play and providing both goals and assists in a system that thrives on quick, incisive forward movement.</p>
<h2>Joining Football's £100m Club</h2>
<p>The move makes Wirtz one of only a handful of players ever transferred for a fee in the £100m bracket, an exclusive group that underlines how the market for the very best talent has escalated. For a player of his age and ceiling, Liverpool clearly view the outlay as a long-term investment rather than a short-term gamble.</p>
<h2>The Bundesliga-to-Premier-League Pipeline</h2>
<p>Wirtz's move continues a well-worn path between Germany's Bundesliga and the Premier League. For years, English clubs have looked to Germany for technically gifted, tactically schooled talent, and that traffic has produced some of the Premier League's most influential signings. Bayer Leverkusen in particular has built a reputation as a finishing school for elite players, developing them in a competitive league before selling at a premium. For Wirtz, arriving in England represents both a bigger commercial stage and a sterner physical test, in a division renowned for its pace and intensity.</p>
<h2>The Economics of a Nine-Figure Transfer</h2>
<p>Deals of this size are rarely just about a single player. Clubs structure them carefully, splitting the fee into a guaranteed base and performance-related add-ons that spread the cost and tie part of the payment to success on the pitch. For the selling club, a record fee funds its own recruitment; for the buyer, it is a calculated bet that a young player's peak years will deliver trophies, commercial growth and, potentially, a profit if he is ever sold. In an era of financial regulation, how a fee is accounted for over the length of a contract matters as much as the headline number.</p>
<h2>What It Means for Liverpool's Rebuild</h2>
<p>A marquee signing sets the tone for a transfer window and sends a message to rivals, supporters and the dressing room alike. Committing a club-record fee to a creative midfielder signals where Liverpool see the greatest need and the clearest room for improvement. The challenge now is integration: giving a new arrival time to adapt to a different league, a new system and higher expectations, while building a side balanced enough to get the best from him. History shows that even the most expensive signings usually need patience before the investment can be judged a success.</p>
<h2>Frequently Asked Questions</h2>
<h3>How much did Liverpool pay for Florian Wirtz?</h3>
<p>The deal is built around a guaranteed fee of roughly £100m, with add-ons that could push the total towards £116m — a club record for Liverpool.</p>
<h3>Where did Wirtz play before Liverpool?</h3>
<p>He came through and starred for Bayer Leverkusen in Germany, making his debut as a teenager and developing into one of Europe's best young playmakers.</p>
<h3>What position does Wirtz play?</h3>
<p>He is an attacking midfielder, typically operating in the creative spaces behind the forwards.</p>
<h2>Key Takeaways</h2>
<ul>
<li>Liverpool signed Florian Wirtz from Bayer Leverkusen in a deal worth up to around £116m.</li>
<li>The fee smashes the club's previous record, the £75m paid for Virgil van Dijk in 2018.</li>
<li>Wirtz chose Anfield ahead of other elite suitors and becomes one of few players moved for a nine-figure fee.</li>
<li>The creative midfielder is seen as a long-term centrepiece of Liverpool's attack.</li>
</ul>
      `,
  },
  {
    id: 'football-cunha',
    // Slug pinned: the headline was rewritten for originality after it was
    // found to duplicate the wording used by another outlet, but the URL predates
    // and is already indexed.
    slug: 'manchester-united-announce-signing-of-matheus-cunha-from-wolves-on-five-year-dea',
    sources: [
      {
        publisher: 'Sky Sports',
        title: 'Matheus Cunha completes £62.5m move to join Ruben Amorim at Old Trafford from Wolves',
        url: 'https://www.skysports.com/football/news/11095/13375784/man-utd-transfer-news-matheus-cunha-completes-62-5m-move-to-join-ruben-amorim-at-old-trafford-from-wolves',
        note: 'Source for the £62.5m release-clause fee and five-year terms',
      },
      {
        publisher: 'ESPN',
        title: 'Man United sign Matheus Cunha from Wolves in £62.5m deal',
        url: 'https://www.espn.com/soccer/story/_/id/45341965/man-united-transfer-matheus-cunha-wolves',
        note: 'Transfer detail and squad context',
      },
      {
        publisher: 'Al Jazeera',
        title: 'Manchester United complete Matheus Cunha signing from Wolves',
        url: 'https://www.aljazeera.com/sports/2025/6/12/manchester-united-complete-matheus-cunha-signing-from-wolves',
        note: 'Confirmation of the completed deal',
      },
    ],
    title: 'What Manchester United are buying in Matheus Cunha, and why the release clause mattered',
    category: 'football',
    categoryLabel: 'Football',
    authorId: 'elvis',
    publishedAt: '2025-06-05T10:00:00Z',
    tags: ['Football', 'Transfers', 'Manchester United'],
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Matheus_Cunha_Brazil_V_Morocco_13_June_2026-177.jpg/1280px-Matheus_Cunha_Brazil_V_Morocco_13_June_2026-177.jpg',
    imageAlt: 'Matheus Cunha in action for Brazil against Morocco at the 2026 World Cup',
    imageCredit: 'Photo by Bryan Berlin via Wikimedia Commons (CC BY-SA 4.0)',
    body: `
<p>Manchester United have completed the signing of Matheus Cunha from Wolverhampton Wanderers, with the Brazil forward joining on a five-year contract. The deal, triggered via a release clause worth around £62.5m, marks an early and clear statement of intent as United look to rebuild an attack that has too often fallen short in recent seasons.</p>
<h2>The Details of the Deal</h2>
<p>United moved decisively to activate the release clause in Cunha's Wolves contract, with the Old Trafford club also holding the option to extend his deal by a further year. Securing the transfer early in the window allowed United to get ahead of rival interest and give their new signing a full pre-season to integrate into the side.</p>
<h2>Who Is Matheus Cunha?</h2>
<p>Cunha is a versatile Brazilian forward who can operate as a central striker, a second striker or off either flank. After developing in Europe with spells in Switzerland, Germany and Spain, he joined Wolves and established himself as one of the Premier League's more creative and combatative attackers — a player who combines flair and skill with genuine work rate and a willingness to press from the front.</p>
<p>At Wolves he became the focal point of the attack, chipping in with goals and assists while carrying much of the creative burden for his side. That blend of end product and industry is exactly what United have been seeking.</p>
<h2>A Dream Move</h2>
<p>For Cunha, the transfer represents the fulfilment of a childhood ambition. Reflecting on the move, he made clear how much joining the club meant to him:</p>
<blockquote>"It's hard to put into words my feelings about becoming a Manchester United player. Ever since I was a child in Brazil watching Premier League games on TV at my grandmother's house, United was my favourite English team, and I dreamed of wearing the red shirt." — Matheus Cunha</blockquote>
<p>He added that his focus was now on pre-season and on helping the club climb back towards the top: "All my focus is now on working hard to become a valuable part of the team, and helping get this club back to the top."</p>
<h2>How He Fits at Old Trafford</h2>
<p>Cunha's flexibility should give United's manager several options. He can lead the line, drop into pockets to link play, or drift wide to combine with team-mates — profiles that suit a modern, fluid front line. His energy without the ball also fits the aggressive pressing that top sides increasingly demand. If he can translate his Wolves form to a bigger stage, he offers both goals and the kind of unpredictability United's attack has lacked.</p>
<h2>Release Clauses Explained</h2>
<p>Cunha's transfer was made possible by a release clause — a pre-agreed figure written into a player's contract that allows another club to trigger a move once they meet it. Clauses like this can accelerate deals, because as soon as the buying club agrees to pay the set amount, the selling club has limited power to stand in the way. For the player, a clause offers a clear route to a bigger move; for clubs, it is a negotiating tool that balances the desire to keep a key asset against the reality that top talent attracts interest. Understanding the mechanism helps explain why some transfers happen so quickly while others drag on for weeks.</p>
<h2>Brazilian Forwards in the Premier League</h2>
<p>Cunha joins a long line of Brazilian attackers to test themselves in English football. The Premier League's blend of speed, physicality and relentless scheduling has historically been a demanding environment for flair players, yet those who adapt often flourish, combining South American technique with the intensity the English game demands. Cunha's own route to the top — via spells in Switzerland, Germany and Spain — means he arrives already accustomed to European football, experience that clubs often see as valuable preparation for the particular challenges of the Premier League.</p>
<h2>The Pressure of Rebuilding an Attack</h2>
<p>Signing a forward early in the window buys time, but it also raises expectations. Supporters want to see an immediate impact, while managers know that new attackers can take months to settle, build understanding with team-mates and find their rhythm in a new system. For a club looking to climb back towards the top, the key is patience paired with clear roles — giving a versatile forward a defined job, whether leading the line or linking play, so his qualities are used rather than diluted. How quickly that understanding clicks will shape the verdict on the deal.</p>
<h2>Frequently Asked Questions</h2>
<h3>How much did Manchester United pay for Matheus Cunha?</h3>
<p>United activated a release clause worth around £62.5m, and also secured the option to extend his contract by an additional year.</p>
<h3>What nationality is Matheus Cunha?</h3>
<p>He is Brazilian, and joined United from Premier League rivals Wolverhampton Wanderers.</p>
<h3>What position does Cunha play?</h3>
<p>He is a versatile forward who can play as a central striker, a second striker or from wide areas.</p>
<h2>Key Takeaways</h2>
<ul>
<li>Manchester United signed Matheus Cunha from Wolves on a five-year deal via a release clause of around £62.5m.</li>
<li>The versatile Brazil forward can play across the front line and is known for his flair and work rate.</li>
<li>Cunha described joining United as a childhood dream fulfilled.</li>
<li>His flexibility and pressing give United fresh attacking options as they rebuild.</li>
</ul>
      `,
  },
  {
    id: 'sport-article-3-ffp',
    // Slug pinned: headline rewritten for specificity, but this URL is
    // already indexed.
    slug: 'transfer-window-revolution-new-financial-fair-play-rules-reshape-market',
    sources: [
      {
        publisher: 'UEFA',
        title: 'Article 94: Squad cost rule — Club Licensing and Financial Sustainability Regulations',
        url: 'https://documents.uefa.com/r/UEFA-Club-Licensing-and-Financial-Sustainability-Regulations-2025/Article-94-Squad-cost-rule-Online',
        note: 'The regulation text setting the squad-cost limit',
      },
      {
        publisher: 'UEFA',
        title: 'Article 93: Calculation of the squad cost ratio',
        url: 'https://documents.uefa.com/r/UEFA-Club-Licensing-and-Financial-Sustainability-Regulations-2026/Article-93-Calculation-of-squad-cost-ratio-Online',
        note: 'How the ratio\'s numerator and denominator are defined',
      },
      {
        publisher: 'UEFA',
        title: 'Financial sustainability',
        url: 'https://www.uefa.com/running-competitions/integrity/financial-sustainability/',
        note: 'UEFA\'s overview of the framework and its aims',
      },
    ],
    title: 'Squad cost ratio, FFP and PSR: the rules that now decide what clubs can spend',
    category: 'football',
    categoryLabel: 'Football',
    authorId: 'elvis',
    publishedAt: '2025-06-12T09:00:00Z',
    tags: ['Football', 'Transfers', 'UEFA', 'Finance'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Crowd_wembley_FAT_08.jpg',
    imageAlt: 'Football fans fill a stadium',
    imageCredit: 'Photo via Wikimedia Commons (public domain)',
    body: `
<p>Not long ago, the transfer market ran on a simple principle: the club with the deepest pockets usually got its target. That world has not disappeared, but it now operates inside a thickening web of financial regulation. Rules with dry names such as Financial Fair Play, squad-cost ratios and Profitability and Sustainability have reshaped how clubs sign, sell and value players. Understanding them has become essential for anyone trying to make sense of a modern transfer window, where accountants and lawyers increasingly sit alongside sporting directors in the decisions that define a season.</p>

<h2>Where It All Began: UEFA Financial Fair Play</h2>
<p>UEFA introduced Financial Fair Play (FFP) more than a decade ago in response to a wave of clubs running up alarming debts and, in some cases, sliding towards insolvency. The core idea was disarmingly simple: clubs should not spend far more than they earn. This was captured in the so-called <strong>break-even requirement</strong>, which measured a club's football-related income against its football-related costs over a rolling period and allowed only a limited, permitted loss.</p>
<p>The aim was never to stop clubs spending money. It was to stop them spending money they did not have, or that depended entirely on an owner writing cheques indefinitely. If a club wanted to buy more, the logic went, it needed to grow its revenue through matchday income, broadcasting deals and commercial partnerships rather than simply borrowing against the future.</p>

<h2>The New Framework: The Squad-Cost Ratio</h2>
<p>FFP proved difficult to police and was widely seen as too blunt for a fast-changing industry. UEFA has since moved towards a more targeted model built around a <strong>squad-cost ratio</strong>. Rather than judging overall break-even, this approach limits what a club can spend specifically on its squad, capping the combined cost of player and coaching wages, transfer fees and agent fees at a set percentage of the club's football revenue.</p>
<p>The reasoning is that squad costs are where clubs typically overreach. By tying them directly to income, UEFA hopes to keep ambition proportionate to means.</p>
<p>The limit was phased in deliberately rather than imposed overnight, giving clubs time to adjust wage bills and recruitment plans. Under UEFA's Club Licensing and Financial Sustainability Regulations, the ceiling was set at <strong>90% of football revenue for 2023/24</strong>, tightened to <strong>80% for 2024/25</strong>, and settles at a permanent <strong>70% from 2025/26 onwards</strong>. Breaching it is not a technicality: the regulations provide for a financial penalty scaled to the size of the excess and to how many times a club has been in breach across the current and previous three seasons, withheld by UEFA directly from the prize and solidarity money the club earns in its competitions.</p>
<p>The practical effect is a hard arithmetic limit on ambition. A club with modest revenue cannot commit the same absolute sum to players as a continental heavyweight, however willing its owner, because the cap is a proportion of what the club itself earns rather than what its owner can afford. That is precisely the point: it pushes clubs to grow revenue first and spend second, and it explains why so much modern transfer business is structured around player sales, add-ons and amortised fees rather than simple cash purchases.</p>

<h2>England's Own System: Profitability and Sustainability Rules</h2>
<p>UEFA's rules only apply to clubs in European competition. Domestically, the Premier League runs its own separate regime, the <strong>Profitability and Sustainability Rules</strong> (PSR). These allow clubs to lose only up to a permitted amount across a three-year assessment period, with certain investments, such as spending on infrastructure, youth development and women's football, excluded from the calculation.</p>
<p>PSR has become one of the most talked-about phrases in English football, not least because breaches now carry real sporting consequences. The existence of two overlapping systems, one European and one domestic, means the biggest clubs must satisfy more than one rulebook at once, and the two do not always pull in the same direction.</p>

<h2>Why the Rules Exist</h2>
<p>Supporters sometimes see these regulations as an obstacle to their club's ambition, but the stated goals are broadly consistent across every framework. The rules are meant to:</p>
<ul>
<li><strong>Protect financial stability</strong>, so that clubs are not one bad season away from collapse.</li>
<li><strong>Preserve competitive balance</strong>, preventing a handful of the wealthiest owners from simply buying every advantage.</li>
<li><strong>Discourage reckless overspending</strong>, particularly wage inflation that ripples through the entire market.</li>
</ul>
<p>Football's history is littered with clubs that chased success too hard and paid for it with administration, relegation or years of rebuilding. Regulation is, in principle, an attempt to make the game more sustainable for everyone.</p>

<h2>How Clubs Respond and Adapt</h2>
<p>Where there are rules, there is creative compliance. Clubs have developed several well-established techniques to work within the limits while still competing hard in the market.</p>
<ul>
<li><strong>Amortisation over long contracts</strong>: a transfer fee is spread across the length of a player's deal for accounting purposes, so a large fee on a lengthy contract counts as a smaller annual cost.</li>
<li><strong>Selling academy players</strong>: a homegrown player has no fee to write down on the books, so any sale is registered as near-pure profit, making young talent especially valuable in the accounts.</li>
<li><strong>Deadline trading</strong>: clubs balance the books before assessment dates by selling as well as buying, sometimes leading to a flurry of end-of-window deals designed as much for the balance sheet as for the pitch.</li>
</ul>

<h2>Criticism and Debate</h2>
<p>The rules remain fiercely contested. Critics argue that tying spending to revenue risks <em>entrenching the established elite</em>, because the clubs that already earn the most are permitted to spend the most, making it harder for ambitious challengers to break through. Others counter that unlimited owner spending would be even worse for competitive balance.</p>
<p>Enforcement has become a battleground of its own. Points deductions, once almost unthinkable, have been handed down for breaches, and clubs have not hesitated to challenge decisions through appeals and legal argument. The debates over what counts as fair revenue, related-party sponsorship and the true value of academy sales are unlikely to be settled soon.</p>

<h2>Frequently Asked Questions</h2>
<h3>Do these rules stop rich owners from investing?</h3>
<p>Not entirely. Owners can still fund infrastructure, academies and long-term growth, and much of that spending sits outside the core calculations. What the rules restrain is the ability to pour money straight into wages and transfer fees far beyond what the club itself generates.</p>

<h3>What is amortisation, in plain terms?</h3>
<p>It is simply spreading a transfer fee across the years of a contract. A large fee signed on a long deal is counted in smaller annual chunks, which softens its immediate impact on a club's regulatory position.</p>

<h3>Are UEFA's rules and the Premier League's rules the same thing?</h3>
<p>No. They are separate systems with different thresholds and methods. UEFA's framework governs clubs in European competition, while the Premier League's PSR applies domestically, and a club competing in Europe must comply with both.</p>

<h2>Key Takeaways</h2>
<ul>
<li>Modern regulation has shifted from FFP's broad break-even test towards a squad-cost ratio that caps spending on wages, fees and agents as a share of revenue.</li>
<li>The Premier League's PSR is a distinct domestic system, so the biggest clubs must satisfy more than one rulebook at once.</li>
<li>Clubs adapt through amortisation, profitable academy sales and deadline-day trading to stay within the limits.</li>
<li>Debate continues over whether the rules protect the game's health or simply lock in the advantages of the wealthiest clubs.</li>
</ul>
      `,
  },
  {
    id: 'home-hero-main',
    // Slug pinned: the headline was rewritten for originality after it was
    // found to duplicate the wording used by another outlet, but the URL predates
    // and is already indexed.
    slug: 'carlo-ancelotti-showers-praise-on-cristiano-ronaldo-after-uefa-nations-league-wi',
    sources: [
      {
        publisher: 'Goal.com',
        title: 'Cristiano Ronaldo told he \'could play for any team in the world\' by Carlo Ancelotti',
        url: 'https://www.goal.com/en-us/lists/football-legend-cristiano-ronaldo-play-any-team-world-by-former-real-madrid-boss-carlo-ancelotti-nations-league-win-portugal/blt5a6aaa8a56e9820e',
        note: 'Source for Ancelotti\'s quotes about Ronaldo',
      },
      {
        publisher: 'CBS Sports',
        title: 'Cristiano Ronaldo\'s Portugal win UEFA Nations League title over Spain in dramatic shootout',
        url: 'https://www.cbssports.com/soccer/news/cristiano-ronaldos-portugal-win-uefa-nations-league-title-over-lamine-yamal-and-spain-in-dramatic-shootout',
        note: 'Match report for the final in Munich',
      },
      {
        publisher: 'Olympics.com',
        title: 'Emotional Cristiano Ronaldo reacts to helping Portugal win the 2025 UEFA Nations League',
        url: 'https://www.olympics.com/en/news/emotional-cristiano-ronaldo-reacts-portugal-2025-uefa-nations-league-trophy-win',
        note: 'Ronaldo\'s own reaction after the final',
      },
    ],
    title: 'Ancelotti on Ronaldo at 40: why he says the forward could still play anywhere',
    category: 'football',
    categoryLabel: 'International Football',
    authorId: 'elvis',
    publishedAt: '2025-06-11T18:00:00Z',
    isTrending: true,
    tags: ['Football', 'Portugal', 'Cristiano Ronaldo', 'Nations League'],
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Cristiano_Ronaldo_2275_%28cropped%29.jpg/1280px-Cristiano_Ronaldo_2275_%28cropped%29.jpg',
    imageAlt: 'Cristiano Ronaldo celebrating a goal for Portugal in September 2025',
    imageCredit: 'Photo by Asatur Yesayants (YantsImages) via Wikimedia Commons (CC BY-SA 4.0)',
    summary: 'Carlo Ancelotti praises Cristiano Ronaldo after Portugal lifts the UEFA Nations League trophy.',
    body: `
<p>At 40, an age when almost every footballer has long since retired, Cristiano Ronaldo added another major honour to his career by helping Portugal win the UEFA Nations League. It was the second time he had lifted the trophy, and it prompted warm praise from one of the most decorated managers in the game, Carlo Ancelotti — a man who knows Ronaldo's qualities better than most.</p>
<h2>A Second Nations League Title</h2>
<p>Portugal sealed the crown by beating Spain in the final, a tight contest that finished 2-2 after extra time before Portugal held their nerve to win 5-3 on penalties. Ronaldo was central to the campaign, leading the line and contributing goals on the way to the title. For a player who first became a senior international more than two decades ago, the win was further proof that his hunger for silverware has not dimmed.</p>
<p>It also underlined a wider truth about the modern Portugal side: while a new generation of talent has emerged around him, Ronaldo remains a focal point and a leader, still capable of decisive contributions on the biggest nights.</p>
<h2>Ancelotti's Verdict</h2>
<p>Ancelotti, who managed Ronaldo during a hugely successful spell at Real Madrid and now leads Brazil, was asked about the forward ahead of a World Cup qualifier. His answer was unequivocal:</p>
<blockquote>"I'm very happy for him. Cristiano is a football legend and remains one at his age, thanks to his seriousness and professionalism. He's still performing at the highest level." — Carlo Ancelotti</blockquote>
<p>Coming from a coach who has worked with a long list of the game's greatest players across Italy, England, France, Germany and Spain, the compliment carried real weight. Ancelotti singled out the professionalism and discipline that have allowed Ronaldo to extend his career far beyond the norm.</p>
<h2>The Secret to His Longevity</h2>
<p>Ronaldo's durability is no accident. Throughout his career he has been renowned for meticulous attention to fitness, diet, recovery and preparation — the very traits Ancelotti highlighted. As his explosive pace has gradually faded, he has reinvented himself as a penalty-box finisher, relying on positioning, timing and a relentless goalscoring instinct rather than the flying wing play of his youth.</p>
<p>That capacity to adapt has kept him relevant at the elite level long after most of his contemporaries stepped away, and it is a major reason he remains a talismanic figure for his country.</p>
<h2>Eyes on 2026</h2>
<p>The praise inevitably turns attention to the 2026 World Cup. It is the one major prize still missing from Ronaldo's collection, and by the time the tournament arrives he will be in his forties — an age at which even legends rarely compete at the very top. Whether he features, and in what role, is one of the sport's compelling subplots. What is certain is that his professionalism, the quality Ancelotti praised, has given him a chance few would have thought possible.</p>
<h2>Frequently Asked Questions</h2>
<h3>How many times has Ronaldo won the Nations League?</h3>
<p>Twice with Portugal, adding to a trophy haul that already included the European Championship in 2016.</p>
<h3>What did Carlo Ancelotti say about Ronaldo?</h3>
<p>He called Ronaldo a football legend who continues to perform at the highest level thanks to his seriousness and professionalism.</p>
<h3>Did Ronaldo and Ancelotti work together?</h3>
<p>Yes. Ancelotti managed Ronaldo at Real Madrid during a highly successful period for the club.</p>
<h2>Key Takeaways</h2>
<ul>
<li>Ronaldo, at 40, helped Portugal win a second UEFA Nations League title, beating Spain on penalties in the final.</li>
<li>Carlo Ancelotti praised his professionalism and enduring quality at the highest level.</li>
<li>His longevity stems from meticulous fitness and a reinvention as a penalty-box finisher.</li>
<li>The 2026 World Cup looms as the one major honour still missing from his career.</li>
</ul>
      `,
  },
  {
    id: 'pl-2026-27-festive-fixtures-guide',
    slug: 'premier-league-christmas-fixtures-2026-every-game-from-boxing-day-to-7-january',
    sources: [
      {
        publisher: 'Premier League',
        title: 'SEVEN Boxing Day matches confirmed as festive fixtures are released',
        url: 'https://www.premierleague.com/en/news/4713230/seven-boxing-day-matches-confirmed-as-festive-fixtures-are-released',
        note: 'Official list of fixtures, kick-off times, broadcasters and the 60-hour rest rule',
      },
      {
        publisher: 'Sky Sports',
        title: 'Premier League Christmas Fixtures: Boxing Day and festive schedule announced as 29 matches shown live on Sky Sports',
        url: 'https://www.skysports.com/football/news/13583921/premier-league-christmas-fixtures-boxing-day-and-festive-schedule-announced-as-29-matches-shown-live-on-sky-sports',
        note: 'Number of games shown live on Sky Sports',
      },
      {
        publisher: 'ESPN',
        title: 'Premier League confirms return of traditional Boxing Day fixtures',
        url: 'https://www.espn.com/soccer/story/_/id/49892988/premier-league-confirms-return-traditional-boxing-day-fixtures',
        note: 'Boxing Day background',
      },
    ],
    title: 'Premier League Christmas Fixtures 2026: Every Game From Boxing Day to 7 January',
    category: 'football',
    categoryLabel: 'Premier League',
    authorId: 'elvis',
    publishedAt: '2026-12-20T10:30:00Z',
    tags: ['Football', 'Premier League', 'Boxing Day', 'Fixtures', 'Christmas', 'Arsenal', 'Liverpool', 'Manchester City'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Crowd_wembley_FAT_08.jpg',
    imageAlt: 'Football fans fill a stadium',
    imageCredit: 'Photo via Wikimedia Commons (public domain)',
    summary:
      'The Premier League plays four rounds in 13 days over Christmas: 40 games from Boxing Day on 26 December to 7 January. There are seven games on Boxing Day, none on Christmas Day, and every club gets at least 60 hours between matches. Here is the full list with UK kick-off times and TV channels.',
    body: `
      <p>The Premier League's busiest period of the season starts on Saturday 26 December. Rounds 17 to 20 are played between Boxing Day and Thursday 7 January, which means 40 games in 13 days. This guide lists every one of them, using the official list published by the Premier League.</p>
      <p>All times are UK time (GMT). Games marked "no UK TV listed" had no broadcaster on the official list when it was published; that can change.</p>

      <h2>The Key Facts</h2>
      <ul>
        <li><strong>Seven games on Boxing Day</strong>, Saturday 26 December.</li>
        <li><strong>No games on Christmas Day</strong>, 28 December, 31 December or 4 January.</li>
        <li><strong>At least 60 hours of rest</strong> for every club between games. The Premier League says this is a promise to clubs because the European and international calendar keeps getting bigger.</li>
        <li><strong>29 games are live on Sky Sports</strong> and 2 on TNT Sports.</li>
      </ul>

      <h2>Round 17: Boxing Day and 27 December</h2>
      <h3>Saturday 26 December</h3>
      <ul>
        <li>12:30 Aston Villa v Leeds (TNT Sports)</li>
        <li>15:00 Everton v Sunderland (no UK TV listed)</li>
        <li>15:00 Fulham v Brighton (no UK TV listed)</li>
        <li>15:00 Ipswich v Brentford (no UK TV listed)</li>
        <li>15:00 Tottenham v Bournemouth (no UK TV listed)</li>
        <li>17:30 Hull v Liverpool (Sky Sports)</li>
        <li>20:00 Newcastle v Manchester City (Sky Sports)</li>
      </ul>
      <h3>Sunday 27 December</h3>
      <ul>
        <li>14:00 Coventry v Chelsea (Sky Sports)</li>
        <li>16:30 Manchester United v Nottingham Forest (Sky Sports)</li>
        <li>19:00 Crystal Palace v Arsenal (Sky Sports)</li>
      </ul>

      <h2>Round 18: 29 and 30 December</h2>
      <h3>Tuesday 29 December</h3>
      <ul>
        <li>19:30 Hull v Leeds (Sky Sports)</li>
        <li>19:30 Tottenham v Brighton (Sky Sports)</li>
        <li>20:15 Everton v Manchester City (Sky Sports)</li>
      </ul>
      <h3>Wednesday 30 December</h3>
      <ul>
        <li>19:30 Coventry v Brentford (Sky Sports)</li>
        <li>19:30 Crystal Palace v Bournemouth (Sky Sports)</li>
        <li>19:30 Fulham v Arsenal (Sky Sports)</li>
        <li>19:30 Manchester United v Sunderland (Sky Sports)</li>
        <li>19:30 Newcastle v Nottingham Forest (Sky Sports)</li>
        <li>20:15 Aston Villa v Liverpool (Sky Sports)</li>
        <li>20:15 Ipswich v Chelsea (Sky Sports)</li>
      </ul>

      <h2>Round 19: New Year</h2>
      <h3>Friday 1 January</h3>
      <ul>
        <li>20:00 Leeds v Everton (Sky Sports)</li>
      </ul>
      <h3>Saturday 2 January</h3>
      <ul>
        <li>12:30 Brighton v Manchester United (TNT Sports)</li>
        <li>15:00 Arsenal v Ipswich (no UK TV listed)</li>
        <li>15:00 Brentford v Crystal Palace (no UK TV listed)</li>
        <li>15:00 Liverpool v Coventry (no UK TV listed)</li>
        <li>15:00 Nottingham Forest v Fulham (no UK TV listed)</li>
        <li>15:00 Sunderland v Hull (no UK TV listed)</li>
        <li>17:30 Bournemouth v Aston Villa (Sky Sports)</li>
      </ul>
      <h3>Sunday 3 January</h3>
      <ul>
        <li>14:00 Chelsea v Newcastle (Sky Sports)</li>
        <li>16:30 Manchester City v Tottenham (Sky Sports)</li>
      </ul>

      <h2>Round 20: 5 to 7 January</h2>
      <h3>Tuesday 5 January</h3>
      <ul>
        <li>19:30 Arsenal v Brentford (Sky Sports)</li>
        <li>19:30 Brighton v Bournemouth (Sky Sports)</li>
        <li>19:30 Everton v Aston Villa (Sky Sports)</li>
        <li>19:30 Nottingham Forest v Hull (Sky Sports)</li>
        <li>20:15 Sunderland v Liverpool (Sky Sports)</li>
      </ul>
      <h3>Wednesday 6 January</h3>
      <ul>
        <li>19:30 Crystal Palace v Chelsea (Sky Sports)</li>
        <li>19:30 Fulham v Tottenham (Sky Sports)</li>
        <li>19:30 Ipswich v Coventry (Sky Sports)</li>
        <li>20:15 Leeds v Manchester City (Sky Sports)</li>
      </ul>
      <h3>Thursday 7 January</h3>
      <ul>
        <li>20:00 Manchester United v Newcastle (Sky Sports)</li>
      </ul>

      <h2>The Title Race Over Christmas</h2>
      <p>Arsenal started this weekend top of the table, with Manchester City second. Their festive runs look like this:</p>
      <ul>
        <li><strong>Arsenal:</strong> Crystal Palace (away, 27 Dec), Fulham (away, 30 Dec), Ipswich (home, 2 Jan), Brentford (home, 5 Jan).</li>
        <li><strong>Manchester City:</strong> Newcastle (away, 26 Dec), Everton (away, 29 Dec), Tottenham (home, 3 Jan), Leeds (away, 6 Jan).</li>
        <li><strong>Liverpool:</strong> Hull (away, 26 Dec), Aston Villa (away, 30 Dec), Coventry (home, 2 Jan), Sunderland (away, 5 Jan).</li>
      </ul>
      <p>City play three of their four games away from home, including a Boxing Day night trip to Newcastle. Liverpool also have three away games. Arsenal have two away and two at home. Before all that, they host Manchester United on 20 December: read our <a href="/article/arsenal-vs-manchester-united-preview-leaders-host-pochettinos-struggling-side">preview of that game</a>.</p>

      <h2>Our Read</h2>
      <p>Christmas often changes the shape of the table, because squads with injuries have little time to recover. The 60-hour rule helps, but four games in 10 to 12 days is still hard. City's run, with three away games including Newcastle and Leeds, looks the toughest of the top three on paper.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>How many Premier League games are on Boxing Day 2026?</h3>
      <p>Seven, on Saturday 26 December.</p>
      <h3>Is there Premier League football on Christmas Day?</h3>
      <p>No. The first festive games are on Boxing Day.</p>
      <h3>What is the 60-hour rule?</h3>
      <p>Every club has at least 60 hours between two games over Christmas and New Year.</p>
      <h3>Which game is on New Year's Day?</h3>
      <p>Leeds v Everton at 20:00 on Friday 1 January is the only game that day.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>40 games in four rounds between 26 December and 7 January.</li>
        <li>Seven games on Boxing Day; none on Christmas Day.</li>
        <li>At least 60 hours of rest between games for every club.</li>
        <li>Manchester City play three of their four festive games away.</li>
      </ul>
      <p><em>Fixtures, times and TV channels are from the official Premier League list, published on 19 October 2026. Kick-off times and TV picks can change, so check before you travel. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'pl-2026-27-arsenal-v-man-utd-preview',
    slug: 'arsenal-vs-manchester-united-preview-leaders-host-pochettinos-struggling-side',
    sources: [
      {
        publisher: 'Arsenal.com',
        title: 'Preview: Arsenal v Manchester United',
        url: 'https://www.arsenal.com/news/preview-arsenal-v-manchester-united-ag0cd6c4vAeK',
        note: 'Club preview and Arsenal team news',
      },
      {
        publisher: 'Manchester United',
        title: 'Team news for Arsenal encounter',
        url: 'https://www.manutd.com/en/news/team-news-for-arsenal-v-man-united-encounter',
        note: 'United team news and Pochettino’s comments',
      },
      {
        publisher: 'Sports Mole',
        title: 'Team News: Arsenal vs. Man Utd injury, suspension lists, predicted XIs',
        url: 'https://www.sportsmole.co.uk/football/arsenal/injury-news/team-news/arsenal-vs-man-utd-injury-suspension-lists-predicted-xis_611451.html',
        note: 'Injury lists for both teams',
      },
      {
        publisher: 'Sky Sports',
        title: 'Football Scores & Fixtures, 20 December 2026',
        url: 'https://www.skysports.com/football-scores-fixtures/2026-12-20',
        note: 'Kick-off time and Sunday fixtures',
      },
      {
        publisher: 'Sport News Africa',
        title: 'Premier League fixtures: weekend schedule and kick-off times (19-21 December 2026)',
        url: 'https://sportnewsafrica.com/en/news/premier-league-fixtures-weekend-schedule-and-kick-off-times-19-21-december-2026/',
        note: 'Table before the weekend',
      },
    ],
    title: 'Arsenal vs Manchester United Preview: The Leaders Host Pochettino’s Struggling Side',
    category: 'football',
    categoryLabel: 'Premier League',
    authorId: 'elvis',
    publishedAt: '2026-12-20T06:10:00Z',
    tags: ['Football', 'Premier League', 'Arsenal', 'Manchester United', 'Mikel Arteta', 'Mauricio Pochettino', 'Preview'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Arsenal_FC%2C_Emirates_stadium_01.jpg/1280px-Arsenal_FC%2C_Emirates_stadium_01.jpg',
    imageAlt: 'The Emirates Stadium in north London, where Arsenal host Manchester United',
    imageCredit: 'Photo: Ank Kumar / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'Arsenal host Manchester United at the Emirates on Sunday 20 December at 16:30 GMT. Arsenal started the weekend top with 34 points. United are 19th with 11 points and have a long injury list. Manchester City’s win on Saturday means Arsenal need a result to stay six points clear.',
    body: `
      <p>Arsenal play Manchester United at the Emirates Stadium on Sunday 20 December. Kick-off is at <strong>16:30 GMT</strong> (4:30pm UK time). It is the last game of Sunday's Premier League programme, after Brighton v Ipswich, Nottingham Forest v Everton and Sunderland v Crystal Palace at 14:00.</p>

      <h2>Why This Game Matters</h2>
      <p>The two clubs are at opposite ends of the table. Arsenal started the weekend top with 34 points from 15 games. United started it 19th with 11 points, 23 points behind them.</p>
      <p>On Saturday, Manchester City <a href="/article/premier-league-saturday-roundup-gakpo-double-sinks-spurs-haaland-beats-hull-newcastle-hit-four-at-brentford">beat Hull 2-1</a> to move within three points of Arsenal. A win today would put Mikel Arteta's side six points clear again before Christmas.</p>

      <h2>Form</h2>
      <ul>
        <li><strong>Arsenal:</strong> beat Bournemouth 4-1 last Sunday. That win ended a six-game winless run, so the mood is better but the run is still fresh.</li>
        <li><strong>Manchester United:</strong> lost 2-1 at Crystal Palace in their last game.</li>
      </ul>

      <h2>Team News: Arsenal</h2>
      <ul>
        <li><strong>Bukayo Saka</strong> is out with a thigh (quad) injury. Arteta said he could be back in training soon.</li>
        <li><strong>Martín Zubimendi</strong> is a doubt. Sources disagree: Arsenal's own preview suggests he is back in contention, while others list him as doubtful or out.</li>
        <li>William Saliba is expected to keep his place, and Kai Havertz, who scored a penalty against Bournemouth, is likely to lead the attack.</li>
      </ul>

      <h2>Team News: Manchester United</h2>
      <ul>
        <li><strong>Out:</strong> Benjamin Šeško (shin), Leny Yoro (thigh), Carlos Baleba (thigh) and Manuel Ugarte (knee), according to Sports Mole.</li>
        <li><strong>Doubtful:</strong> Lisandro Martínez, Matheus Cunha and Matthijs de Ligt, all with knocks.</li>
        <li>Mauricio Pochettino said the injured players are at different stages of recovery and will be checked day by day.</li>
        <li>Former Arsenal player Ayden Heaven is available.</li>
      </ul>

      <h2>What to Watch</h2>
      <p><strong>Arsenal without Saka.</strong> Saka is usually Arsenal's main threat on the right. Without him, more depends on Martin Ødegaard, who scored twice against Bournemouth, and on whoever plays wide.</p>
      <p><strong>United's defence.</strong> With Yoro out and Martínez and De Ligt doubtful, United may have to use a new centre-back pairing against the league leaders.</p>

      <h2>Our Read</h2>
      <p>On paper this is one of the most one-sided games of the weekend. Arsenal are top and at home; United are in the relegation zone with several important players missing. But Arsenal's recent winless run shows that results have not always followed form on paper this season, and United have nothing to lose. A narrow Arsenal win looks most likely, but we would not rule out a close game.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>What time is Arsenal vs Manchester United?</h3>
      <p>Sunday 20 December 2026 at 16:30 GMT (4:30pm UK time) at the Emirates Stadium.</p>
      <h3>Is Bukayo Saka playing for Arsenal?</h3>
      <p>No. Saka is out with a thigh injury.</p>
      <h3>Where are Arsenal and Manchester United in the table?</h3>
      <p>Before this weekend, Arsenal were first with 34 points and United were 19th with 11 points.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Arsenal (1st) host Manchester United (19th) at 16:30 GMT on Sunday.</li>
        <li>City's Saturday win means Arsenal need to win to go six points clear again.</li>
        <li>Saka is out for Arsenal; Zubimendi is a doubt.</li>
        <li>United are without Šeško, Yoro, Baleba and Ugarte.</li>
      </ul>
      <p><em>Team news, kick-off time and the table are from the sources below and were correct on the morning of the match. Team news can change before kick-off. The "Our Read" section is opinion, not a prediction you should rely on.</em></p>
    `,
  },
  {
    id: 'pl-2026-27-md16-saturday-roundup',
    slug: 'premier-league-saturday-roundup-gakpo-double-sinks-spurs-haaland-beats-hull-newcastle-hit-four-at-brentford',
    sources: [
      {
        publisher: 'Sky Sports',
        title: 'Liverpool 2-1 Tottenham: Cody Gakpo scores twice to haunt Spurs as Reds go third in Premier League',
        url: 'https://www.skysports.com/football/liverpool-vs-tottenham-hotspur/7118417785078576232',
        note: 'Liverpool goals and their move to third',
      },
      {
        publisher: 'ESPN',
        title: 'Liverpool 2-1 Spurs (Dec 19, 2026) Game Analysis',
        url: 'https://www.espn.com/soccer/report/_/gameId/401879200',
        note: 'Goal minutes, assists and Spurs’ record at Anfield',
      },
      {
        publisher: 'Liverpool FC',
        title: 'Match report: Cody Gakpo scores twice as Liverpool beat Tottenham',
        url: 'https://www.liverpoolfc.com/news/liverpool-2-1-tottenham-hotspur-match-report-premier-league',
        note: 'Club match report',
      },
      {
        publisher: 'Sky Sports',
        title: 'Man City 2-1 Hull City - Match Report & Highlights',
        url: 'https://skysports.com/football/manchester-city-vs-hull-city/7406770667331740232',
        note: 'Haaland’s goals and Hull’s late reply',
      },
      {
        publisher: 'The Tribune',
        title: 'Haaland brace fires Manchester City to 2–1 victory over Hull City, Barnes double inspires Newcastle’s 4–1 rout of Brentford',
        url: 'https://tribuneindia.com/news/brentford/premier-league-haaland-brace-fires-manchester-city-to-2-1-victory-over-hull-city-barnes-double-inspires-newcastles-4-1-rout-of-brentford',
        note: 'Brentford v Newcastle goals and red card',
      },
      {
        publisher: 'Geo Super',
        title: 'Haaland helps Manchester City down Hull, Leeds beat 10-man Fulham',
        url: 'https://www.geosuper.tv/latest/62171-haaland-helps-manchester-city-down-hull-leeds-beat-10-man-fulham',
        note: 'Leeds v Fulham goals',
      },
      {
        publisher: 'ESPN',
        title: 'Bournemouth 1-1 Coventry (Dec 19, 2026) Game Analysis',
        url: 'https://www.espn.com/soccer/report/_/gameId/401878740',
        note: 'Goals, match stats and the table position of both teams',
      },
    ],
    title: 'Premier League Saturday Roundup: Gakpo Double Sinks Spurs, Haaland Beats Hull, Newcastle Hit Four at Brentford',
    category: 'football',
    categoryLabel: 'Premier League',
    authorId: 'elvis',
    publishedAt: '2026-12-20T06:00:00Z',
    tags: ['Football', 'Premier League', 'Liverpool', 'Tottenham Hotspur', 'Manchester City', 'Newcastle United', 'Leeds United', 'Cody Gakpo', 'Erling Haaland'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Liverpool_anfield_road_stadium.jpg/1280px-Liverpool_anfield_road_stadium.jpg',
    imageAlt: 'Anfield, Liverpool’s stadium, where Liverpool beat Tottenham 2-1',
    imageCredit: 'Photo: Arne Müseler / CC BY-SA 3.0 DE via Wikimedia Commons',
    summary:
      'Five Premier League games were played on Saturday 19 December. Cody Gakpo scored twice as Liverpool beat Tottenham 2-1 and moved up to third. Erling Haaland also scored twice in Manchester City’s 2-1 win over Hull. Newcastle won 4-1 at ten-man Brentford, Leeds beat Fulham 3-0, and Coventry got a late draw at Bournemouth.',
    body: `
      <p>Five Premier League games were played on Saturday 19 December, in Matchweek 16. The two biggest clubs in action both won 2-1, and both had one player to thank. Cody Gakpo scored twice for Liverpool against Tottenham. Erling Haaland scored twice for Manchester City against Hull. Here is every result.</p>

      <h2>All Saturday Results</h2>
      <ul>
        <li><strong>Liverpool 2-1 Tottenham Hotspur</strong></li>
        <li><strong>Manchester City 2-1 Hull City</strong></li>
        <li><strong>Brentford 1-4 Newcastle United</strong></li>
        <li><strong>Leeds United 3-0 Fulham</strong></li>
        <li><strong>Bournemouth 1-1 Coventry City</strong></li>
      </ul>

      <h2>Liverpool 2-1 Tottenham: Gakpo Scores Both</h2>
      <p>Liverpool took the lead at Anfield in the 37th minute. Spurs midfielder Mateus Fernandes lost the ball, Florian Wirtz passed to Gakpo, and Gakpo scored. Tottenham equalised ten minutes after half-time: James Maddison dribbled into space in front of the Kop and finished calmly.</p>
      <p>The winner came seven minutes from the end. Gakpo scored with a strong header, set up by Bradley Barcola. Sky Sports reported that the win moved Liverpool up to third. ESPN noted that Spurs have now gone 16 Premier League games at Anfield without a win.</p>
      <p>Tottenham completed 479 passes, more than Liverpool, according to ESPN, but they could not find a second goal. For Liverpool, it was a good answer to last weekend's 0-0 home draw with Leeds and their <a href="/article/chelsea-3-0-liverpool-caicedo-header-and-late-goals-beat-ten-man-reds">3-0 defeat at Chelsea</a>.</p>

      <h2>Manchester City 2-1 Hull: Haaland Again</h2>
      <p>Haaland put City ahead with a header in the first half and scored again late in the game. Reports give the second goal at the 76th or 77th minute. Hull did not give up. In the 86th minute, goalkeeper Gianluigi Donnarumma made a mistake and Ilyas Ansah scored for Hull. City held on for the last few minutes.</p>
      <p>A week after the <a href="/article/manchester-city-3-3-chelsea-two-var-checks-decide-a-six-goal-draw-in-marescas-first-game-against-his-old-club">3-3 draw with Chelsea</a>, Enzo Maresca's team got back to winning, but Hull made them work hard until the end. City stay second.</p>

      <h2>Brentford 1-4 Newcastle: A Red Card Changes Everything</h2>
      <p>Brentford started perfectly. Dango Ouattara scored in the fourth minute. The game turned when Brentford goalkeeper Caoimhín Kelleher was sent off. Harvey Barnes scored the free kick that followed, in the 34th minute, to make it 1-1.</p>
      <p>Against ten men, Newcastle took control early in the second half. Joelinton scored in the 47th minute, Barnes added his second shortly after, and Matías Fernández-Pardo made it 4-1 in the 57th minute.</p>

      <h2>Leeds 3-0 Fulham: Calvert-Lewin Makes Up for a Miss</h2>
      <p>Fulham played most of the second half with ten men, but Leeds needed a long time to make it count. In the 78th minute, Bernd Leno saved a Dominic Calvert-Lewin penalty, but Calvert-Lewin scored the rebound. Daniel James made it 2-0 in the 86th minute, and Calvert-Lewin scored again in stoppage time.</p>

      <h2>Bournemouth 1-1 Coventry: A Late Header Saves a Point</h2>
      <p>Bournemouth had almost everything except the win. ESPN's numbers show 71% possession, 22 shots and 14 corners for the home side, against 7 shots for Coventry. António Silva scored in first-half stoppage time. With one minute left, substitute Tatsuhiro Sakamoto headed in the equaliser. ESPN reported it was Coventry's first away point of the Premier League season. Bournemouth are tenth on 23 points and Coventry are 14th on 16 points.</p>

      <h2>What It Means at the Top</h2>
      <p>Going into the weekend, Arsenal were top on 34 points, six ahead of City. City's win cuts that gap to three points until Arsenal play their game this weekend. Liverpool's win takes them to third. The rest of Matchweek 16 is still to be played.</p>

      <h2>Our Read</h2>
      <p>Both big winners on Saturday relied on their main striker. Gakpo and Haaland scored all four goals for Liverpool and City between them. Neither team was at its best, and both conceded to a team that kept going. The most one-sided game was at Brentford, where a red card in the first half turned a 1-0 lead into a 4-1 defeat.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who scored for Liverpool against Tottenham?</h3>
      <p>Cody Gakpo scored both goals, in the 37th and 83rd minutes. James Maddison scored for Tottenham.</p>
      <h3>Who scored for Manchester City against Hull?</h3>
      <p>Erling Haaland scored both City goals. Ilyas Ansah scored for Hull in the 86th minute.</p>
      <h3>Why did Brentford lose 4-1 to Newcastle?</h3>
      <p>Brentford led 1-0, but goalkeeper Caoimhín Kelleher was sent off before half-time. Newcastle scored four times against ten men.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Gakpo's two goals gave Liverpool a 2-1 win over Spurs and moved them up to third.</li>
        <li>Haaland scored twice as City beat Hull 2-1 and stayed second.</li>
        <li>Harvey Barnes scored twice as Newcastle won 4-1 at Brentford after Kelleher's red card.</li>
        <li>Calvert-Lewin scored twice in Leeds' 3-0 win over ten-man Fulham.</li>
        <li>Sakamoto's 89th-minute header earned Coventry a 1-1 draw at Bournemouth.</li>
      </ul>
      <p><em>Scores, scorers and statistics are from the sources below. Sources differ slightly on the minute of Haaland's second goal (76th or 77th). The "Our Read" section is analysis. Arsenal's points total is from before this weekend's games.</em></p>
    `,
  },
  {
    id: 'pl-2026-27-man-city-3-3-chelsea',
    slug: 'manchester-city-3-3-chelsea-two-var-checks-decide-a-six-goal-draw-in-marescas-first-game-against-his-old-club',
    sources: [
      {
        publisher: 'ESPN',
        title: 'Man City 3-3 Chelsea (Dec 12, 2026) Game Analysis',
        url: 'https://www.espn.com/soccer/report/_/gameId/401878742',
        note: 'Goals, VAR checks, attendance and the table after Matchweek 15',
      },
      {
        publisher: 'NBC Sports',
        title: 'Manchester City 3-3 Chelsea: Recap, video highlights, scorers, analysis after VAR controversy',
        url: 'https://www.nbcsports.com/soccer/live/manchester-city-vs-chelsea-live-updates-score-goals-highlights-stats-2026-december-12',
        note: 'Assists, VAR reviews and the Emegha injury',
      },
      {
        publisher: 'Yahoo Sports (CityXtra)',
        title: 'Match Report & Player Ratings: Manchester City 3-3 Chelsea (Premier League)',
        url: 'https://sports.yahoo.com/soccer/articles/match-report-player-ratings-manchester-195025256.html',
        note: 'Goal minutes, the own goal and key saves',
      },
    ],
    title: 'Manchester City 3-3 Chelsea: Two VAR Checks Decide a Six-Goal Draw in Maresca’s First Game Against His Old Club',
    category: 'football',
    categoryLabel: 'Premier League',
    authorId: 'elvis',
    publishedAt: '2026-12-13T18:00:00Z',
    tags: ['Football', 'Premier League', 'Manchester City', 'Chelsea', 'Enzo Maresca', 'Xabi Alonso', 'Erling Haaland', 'Cole Palmer', 'VAR'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Etihad_Stadium.jpg/1280px-Etihad_Stadium.jpg',
    imageAlt: 'The Etihad Stadium in Manchester, where Manchester City drew 3-3 with Chelsea',
    imageCredit: 'Photo: Cléria De Souza / CC BY 2.0 via Wikimedia Commons',
    summary:
      'Manchester City and Chelsea drew 3-3 at the Etihad. Chelsea led twice, City came back twice, and both of the last two goals were decided by long VAR checks: Cole Palmer’s goal was given after an offside review, and Levi Colwill’s late own goal was allowed to stand.',
    body: `
      <p>Manchester City and Chelsea drew 3-3 at the Etihad Stadium on Saturday 12 December. Chelsea scored first, City scored twice to lead 2-1, Chelsea scored twice to lead 3-2, and City equalised with six minutes left through a Levi Colwill own goal. The crowd was 60,356.</p>
      <p>It was Enzo Maresca's first game against Chelsea since he left Stamford Bridge on New Year's Day. In our <a href="/article/manchester-city-vs-chelsea-preview-maresca-faces-his-old-club-as-alonso-chases-a-third-straight-win">preview</a>, Xabi Alonso's Chelsea were chasing a third straight league win. They came within six minutes of it.</p>

      <h2>The Goals</h2>
      <ul>
        <li><strong>20' Levi Colwill, 0-1.</strong> Morgan Rogers played a free kick short to Pedro Neto on the right. Neto drove a low cross across the six-yard box and Colwill put it in.</li>
        <li><strong>52' Erling Haaland, 1-1.</strong> Jérémy Doku found Haaland about ten yards out, and he finished first time.</li>
        <li><strong>62' Iliman Ndiaye, 2-1.</strong> Elliot Anderson ran into the box past two defenders and set up Ndiaye.</li>
        <li><strong>74' Morgan Rogers, 2-2.</strong> From a Neto corner, Rogers got to the ball first at the near post and put it past Gianluigi Donnarumma.</li>
        <li><strong>78' Cole Palmer, 2-3.</strong> Palmer poked the ball in from close range. It was first ruled out for offside, then given after a long VAR check.</li>
        <li><strong>84' Levi Colwill (own goal), 3-3.</strong> Joško Gvardiol crossed towards Marc Guéhi. Goalkeeper Emiliano Martínez and Colwill collided, and the ball went in.</li>
      </ul>

      <h2>The Two VAR Checks</h2>
      <p>Both of the last two goals took a long time to confirm. For Palmer's goal, VAR checked for offside and decided he was onside, so the goal stood. For the equaliser, VAR checked whether Gvardiol was offside and whether Guéhi had fouled the goalkeeper. It found neither, and the goal stood. ESPN reported that City fans grew angry during the delay. Alonso summed it up as one decision for Chelsea and one against them.</p>

      <h2>Other Key Moments</h2>
      <ul>
        <li>Chelsea striker Emmanuel Emegha went off injured before the half-hour and was replaced by Danny Welbeck.</li>
        <li>Before Rogers' equaliser, Martínez saved a close-range shot from Ayyoub Bouaddi.</li>
        <li>Romeo Lavia blocked a shot from Antoine Semenyo that looked likely to go in.</li>
        <li>In stoppage time, Martínez saved again from Ndiaye at close range to keep the draw.</li>
      </ul>

      <h2>The Table</h2>
      <p>Arsenal beat Bournemouth 4-1 on Sunday and are now six points clear. The top seven after Matchweek 15:</p>
      <ol>
        <li>Arsenal, 34</li>
        <li>Manchester City, 28</li>
        <li>Brighton, 27</li>
        <li>Liverpool, 26</li>
        <li>Brentford, 25</li>
        <li>Leeds United, 24</li>
        <li>Chelsea, 23</li>
      </ol>

      <h2>Our Read</h2>
      <p>City played much better after half-time and turned the game in ten minutes, but they could not hold the lead. Chelsea showed the same spirit as in their <a href="/article/chelsea-3-0-liverpool-caicedo-header-and-late-goals-beat-ten-man-reds">3-0 win over Liverpool</a>, coming back from 2-1 down after losing Emegha to injury early on. For City, the bigger problem is the gap: they started the day close to Arsenal and ended the weekend six points behind.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>What was the score in Man City vs Chelsea?</h3>
      <p>It finished 3-3 at the Etihad on 12 December 2026.</p>
      <h3>Who scored in Man City 3-3 Chelsea?</h3>
      <p>For City: Erling Haaland (52'), Iliman Ndiaye (62') and a Levi Colwill own goal (84'). For Chelsea: Levi Colwill (20'), Morgan Rogers (74') and Cole Palmer (78').</p>
      <h3>Why did VAR take so long?</h3>
      <p>VAR checked Palmer's goal for offside and the equaliser for offside and a foul on the goalkeeper. Both goals stood.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>City and Chelsea drew 3-3, with Chelsea leading twice.</li>
        <li>Colwill scored at both ends: Chelsea's opener and City's late equaliser.</li>
        <li>Palmer's goal and the own goal both stood after long VAR checks.</li>
        <li>City are second, six points behind Arsenal; Chelsea stay seventh on 23 points.</li>
      </ul>
      <p><em>Goals, VAR checks and the table are from the sources below. The sources differ slightly on some details: one gives Palmer's goal at 82' and credits the own goal to Martínez. We use the minutes and credit given by ESPN and Yahoo Sports. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'pl-2026-27-man-city-v-chelsea-preview',
    slug: 'manchester-city-vs-chelsea-preview-maresca-faces-his-old-club-as-alonso-chases-a-third-straight-win',
    sources: [
      {
        publisher: 'SB Nation (via Yahoo Sports)',
        title: 'Manchester City vs. Chelsea, Premier League: Preview, team news, how to watch',
        url: 'https://sports.yahoo.com/soccer/articles/manchester-city-vs-chelsea-premier-024119047.html',
        note: 'Kick-off time, referee, team news and Xabi Alonso quotes (via Football.London)',
      },
      {
        publisher: 'City Xtra (via Yahoo Sports)',
        title: 'Chelsea Are a Good Team With a Very Good Manager, Says Enzo Maresca Ahead of Manchester City Visit',
        url: 'https://sports.yahoo.com/soccer/articles/chelsea-good-team-very-good-203000165.html',
        note: 'Maresca press conference quotes and Chelsea’s recent run',
      },
      {
        publisher: 'SportsJOE',
        title: 'Maresca on City form and Chelsea return',
        url: 'https://www.sportsjoe.ie/football/maresca-man-city-chelsea-performances-no-regrets-press-conference-367035',
        note: 'Maresca quotes, City’s league run and the Barcelona defeat',
      },
      {
        publisher: 'World in Sport',
        title: 'Premier League Weekend Round-Up: 5–6 December 2026',
        url: 'https://worldinsport.com/premier-league-weekend-round-up-5-6-december-2026/',
        note: 'Table after Matchweek 14',
      },
    ],
    title: 'Manchester City vs Chelsea Preview: Maresca Faces His Old Club as Alonso Chases a Third Straight Win',
    category: 'football',
    categoryLabel: 'Premier League',
    authorId: 'elvis',
    publishedAt: '2026-12-12T09:20:00Z',
    tags: ['Football', 'Premier League', 'Manchester City', 'Chelsea', 'Enzo Maresca', 'Xabi Alonso', 'Preview'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Etihad_Stadium.jpg/1280px-Etihad_Stadium.jpg',
    imageAlt: 'The Etihad Stadium in Manchester, home of Manchester City',
    imageCredit: 'Photo: Cléria De Souza / CC BY 2.0 via Wikimedia Commons',
    summary:
      'Second-placed Manchester City host seventh-placed Chelsea at the Etihad on Saturday 12 December at 17:30 GMT. Enzo Maresca faces the club he left less than a year ago, and Xabi Alonso’s Chelsea arrive after wins over Crystal Palace and Liverpool.',
    body: `
      <p>Manchester City play Chelsea at the Etihad Stadium on Saturday 12 December. Kick-off is at 17:30 GMT. City are second in the Premier League on 27 points, four behind leaders Arsenal. Chelsea are seventh on 22 points, five behind City. The referee is Sam Barrott, and Paul Tierney is the VAR.</p>
      <p>It is also the first time Enzo Maresca faces Chelsea as City manager. He left Stamford Bridge less than a year ago, and Chelsea are now managed by Xabi Alonso.</p>

      <h2>Manchester City: Good Performances, Mixed Results</h2>
      <p>City started the season with <a href="/article/seven-from-seven-enzo-maresca-sets-a-premier-league-record-at-manchester-city">seven league wins in a row</a>, making Maresca the first manager to win his first seven Premier League games in charge of a club. Since then the results have been harder to come by. City have dropped points away at Arsenal and at home to Brighton, and last weekend they drew 1-1 at Brentford. On Tuesday they lost 2-1 at Barcelona in the Champions League, a defeat that pushed them out of the top eight in the league phase. According to Opta figures quoted by SportsJOE, Barcelona had 16 shots to City's 8 that night.</p>
      <p>Maresca does not think the performances are the problem. Speaking about the league games City did not win, he said, as reported by SportsJOE: "they are all games we didn't win... but I think they are games we did enough to win the game."</p>
      <p><strong>Team news:</strong> SB Nation lists Mateo Kovačić as City's only unavailable player.</p>

      <h2>Chelsea: Two Wins After a Bad Run</h2>
      <p>Chelsea's form has turned quickly. They lost three league games in a row, including a <a href="/article/chelsea-1-4-leeds-okafor-double-ends-a-27-year-wait-at-stamford-bridge">4-1 home defeat to Leeds</a>. Then they came from behind to beat Crystal Palace with two goals in stoppage time, and last Saturday they <a href="/article/chelsea-3-0-liverpool-caicedo-header-and-late-goals-beat-ten-man-reds">beat Liverpool 3-0</a> at Stamford Bridge.</p>
      <p>"I'm happy with how things have developed for us, especially in the last couple of games," Alonso said, according to Football.London. He added: "And tomorrow we have a great opportunity to play in a context that will be very demanding."</p>
      <p><strong>Team news:</strong> João Pedro is still out. Maxence Lacroix is expected to be available after missing the last five weeks. Emmanuel Emegha, who scored against Liverpool, has four goals in his first five Premier League games, according to SB Nation.</p>

      <h2>Maresca Against His Old Club</h2>
      <p>Maresca spent 18 months at Chelsea. "It will be a nice feeling, I spent 18 months there," he said at his press conference, according to SportsJOE. He also said he had no regrets about how his time there ended.</p>
      <p>He knows many of Chelsea's players well. Cole Palmer and Morgan Rogers both played for him in City's under-21 side before they left the club. Maresca also said Chelsea look different under Alonso: "I think they're a good team with a very good manager," he said, as reported by City Xtra. "But with the new manager, they play in a different way."</p>

      <h2>What Is at Stake</h2>
      <ul>
        <li><strong>For City:</strong> a win would take them to 30 points, one behind Arsenal until the leaders play their own game this weekend. A defeat would leave them only two points ahead of Chelsea.</li>
        <li><strong>For Chelsea:</strong> a win would take them to 25 points, two behind City and level with third-placed Liverpool before the rest of the weekend's games.</li>
      </ul>

      <h2>Our Read</h2>
      <p>On paper, City are the stronger side, they are at home, and they have almost no injuries. But their recent results have not matched their performances, and Chelsea arrive with confidence after two wins in four days. The key may be Chelsea's set pieces and their bench: against Liverpool, they scored from a corner and twice through substitutes. For Maresca, beating his former club would be the clearest answer to the questions about City's recent run.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>What time is Manchester City vs Chelsea?</h3>
      <p>Kick-off is at 17:30 GMT on Saturday 12 December 2026 at the Etihad Stadium.</p>
      <h3>Who is the referee for Manchester City vs Chelsea?</h3>
      <p>Sam Barrott, with Paul Tierney as the VAR.</p>
      <h3>Where are Manchester City and Chelsea in the table?</h3>
      <p>City are second on 27 points and Chelsea seventh on 22 points after 14 games.</p>
      <h3>Did Enzo Maresca manage Chelsea?</h3>
      <p>Yes. He spent 18 months at Chelsea before leaving less than a year ago. This is his first game against them as Manchester City manager.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Second plays seventh at the Etihad, with five points between the teams.</li>
        <li>Maresca faces Chelsea for the first time since leaving the club.</li>
        <li>City lost at Barcelona on Tuesday; Chelsea have won their last two league games.</li>
        <li>Kovačić is City's only absentee; João Pedro is out for Chelsea, and Lacroix is expected back.</li>
      </ul>
      <p><em>Fixture details, team news and quotes are from the sources below and were correct when this was published, before kick-off. The "Our Read" section is analysis, not a prediction of the result.</em></p>
    `,
  },
  {
    id: 'f1-2026-abu-dhabi-result',
    slug: 'abu-dhabi-grand-prix-2026-result-verstappen-wins-the-finale-as-norris-penalty-hands-red-bull-third',
    sources: [
      {
        publisher: 'Formula 1',
        title: 'Verstappen storms to sensational victory over Piastri in Abu Dhabi thriller',
        url: 'https://www.formula1.com/en/latest/article/verstappen-storms-to-sensational-victory-over-piastri-in-abu-dhabi-thriller.4tjWMYdxUNZVi4Rh1DttkW',
        note: 'Race report, pit stops, team radio and Verstappen quotes',
      },
      {
        publisher: 'Sky Sports',
        title: 'Abu Dhabi GP: Max Verstappen wins thrilling 2026 Formula 1 season-finale from Oscar Piastri and Kimi Antonelli',
        url: 'https://www.skysports.com/f1/news/13620685/abu-dhabi-gp-max-verstappen-wins-thrilling-2026-formula-1-season-finale-from-oscar-piastri-and-kimi-antonelli',
        note: 'Full classification, overtakes and the Norris penalty',
      },
      {
        publisher: 'Wikipedia',
        title: '2026 Abu Dhabi Grand Prix',
        url: 'https://en.wikipedia.org/wiki/2026_Abu_Dhabi_Grand_Prix',
        note: 'Qualifying, final standings and McLaren’s petition for review',
      },
      {
        publisher: 'RaceFans',
        title: '2026 Abu Dhabi Grand Prix race result and final championship points',
        url: 'https://www.racefans.net/2026/12/06/2026-abu-dhabi-grand-prix-race-result-and-final-championship-points/',
        note: 'Final championship points',
      },
    ],
    title: 'Abu Dhabi Grand Prix 2026 Result: Verstappen Wins the Finale as a Norris Penalty Hands Red Bull Third',
    category: 'sports',
    categoryLabel: 'Formula 1',
    authorId: 'elvis',
    publishedAt: '2026-12-12T07:00:00Z',
    tags: ['Formula 1', 'Abu Dhabi Grand Prix', 'Max Verstappen', 'Oscar Piastri', 'Kimi Antonelli', 'Lando Norris', 'Isack Hadjar', 'Red Bull', 'McLaren', 'Mercedes'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Yas_Marina_Circuit%2C_Abu_Dhabi.jpg/1280px-Yas_Marina_Circuit%2C_Abu_Dhabi.jpg',
    imageAlt: 'The Yas Marina Circuit in Abu Dhabi, venue of the Formula 1 season finale',
    imageCredit: 'Photo: Abdul Awaes / CC BY 2.0 via Wikimedia Commons',
    summary:
      'Max Verstappen passed Oscar Piastri on the second-last lap to win the 2026 season finale. A five-second penalty for Lando Norris after the race dropped McLaren one point behind Red Bull in the fight for third in the constructors’ championship.',
    body: `
      <p>The 2026 Formula 1 season ended at the Yas Marina Circuit on Sunday 6 December with a close fight for the win. Max Verstappen won after passing Oscar Piastri on lap 57 of 58. Champion Kimi Antonelli was third. Three hours after the flag, a penalty for Lando Norris settled the last open fight of the season: Red Bull, not McLaren, finished third in the constructors' championship.</p>
      <p>Both titles were already decided before this race. Antonelli won the drivers' championship in Mexico City and Mercedes won the constructors' title in São Paulo.</p>

      <h2>Hadjar's First Pole</h2>
      <p>Isack Hadjar took the first pole position of his career on Saturday, with a lap of 1:23.956 in his Red Bull. Antonelli was second, just over a tenth slower. George Russell was third, only 0.004 seconds ahead of Verstappen. Piastri started fifth, Lewis Hamilton sixth and Norris seventh.</p>
      <p>Hadjar's lead did not last long. Antonelli led into Turn 1, and Verstappen passed Russell at Turn 1 and Hadjar at Turn 12 to run second by the end of the first lap. Hadjar's car was damaged early in the race and he finished eighth.</p>

      <h2>How the Race Was Won</h2>
      <p>On the first lap Pierre Gasly hit Arvid Lindblad, who retired. A virtual safety car followed, and Gasly was given a five-second penalty.</p>
      <p>Verstappen made his first stop on lap 15 and switched to the medium tyre. That stint was the hardest part of his day. Antonelli passed him around the outside of Turn 9 on lap 29, and Verstappen said afterwards that it "did look like we were out" in the middle of the race.</p>
      <p>McLaren chose to stop only once. Norris pitted on lap 32 after a big lock-up, and Piastri stayed out until lap 35. Verstappen made his second stop on the same lap as Piastri and went onto new soft tyres. That gave him the pace to attack at the end. McLaren also swapped their cars back so that Piastri led Norris, after Piastri said on the radio that he was "getting held up".</p>
      <p>Verstappen passed Norris for second at Turn 9 on lap 53. With three laps left he braked too late at Turn 12 when trying to pass Piastri, and lost his chance for a moment. On the second-last lap he tried again at Turn 9, braked very late on the inside and took the lead. He won by 1.672 seconds.</p>

      <h2>Final Classification (Top Ten)</h2>
      <ol>
        <li>Max Verstappen (Red Bull), 1:27:36.635</li>
        <li>Oscar Piastri (McLaren), +1.672s</li>
        <li>Kimi Antonelli (Mercedes), +2.315s</li>
        <li>George Russell (Mercedes), +9.533s</li>
        <li>Lando Norris (McLaren), +13.790s, including a five-second penalty</li>
        <li>Lewis Hamilton (Ferrari), +15.802s</li>
        <li>Charles Leclerc (Ferrari), +17.050s</li>
        <li>Isack Hadjar (Red Bull), +23.772s</li>
        <li>Pierre Gasly (Alpine), +1:14.443</li>
        <li>Oliver Bearman (Haas), +1:23.174</li>
      </ol>
      <p>Liam Lawson crossed the line tenth but dropped to 13th because of a five-second penalty. Gabriel Bortoleto, Valtteri Bottas and Lindblad did not finish. Verstappen also set the fastest lap, a 1:27.335 on lap 36.</p>

      <h2>The Norris Penalty</h2>
      <p>On the second-last lap Norris went off the track at Turn 6 while fighting Russell and stayed ahead. "That's a lasting advantage, he just drove off the track. He needs to give the place now," Russell said on the radio, according to Formula 1's report. The stewards agreed and gave Norris a five-second penalty for gaining a lasting advantage. It dropped him from fourth to fifth and moved Russell up to fourth.</p>
      <p>Those two lost points decided third place in the constructors' championship. Red Bull finished on 485 points and McLaren on 484. On 8 December, McLaren lodged a petition for a right of review of the penalty. The stewards must first decide whether there is a significant new element before they look at the case again. When this article was published, we could not find a decision.</p>

      <h2>A Win for His Family, and a Goodbye</h2>
      <p>It was Verstappen's fifth win of 2026 and a record sixth win at the Abu Dhabi Grand Prix. He dedicated it to a family member who died earlier in the week. "I promised my family, my aunt, my cousins, I was going to win for him and I did that today," he said, according to Formula 1. It was also his last race with race engineer Gianpiero Lambiase. "I know it's my final race with GP," he said. His verdict on the day: "Crazy, crazy race."</p>

      <h2>Final Championship Standings</h2>
      <p>Drivers:</p>
      <ol>
        <li>Kimi Antonelli (Mercedes), 442</li>
        <li>Max Verstappen (Red Bull), 341</li>
        <li>George Russell (Mercedes), 294</li>
        <li>Lando Norris (McLaren), 284</li>
        <li>Lewis Hamilton (Ferrari), 283</li>
      </ol>
      <p>Constructors: Mercedes 736, Ferrari 545, Red Bull 485, McLaren 484.</p>
      <p>Russell kept the third place he took in Qatar. Norris passed Hamilton for fourth by one point.</p>

      <h2>Our Read</h2>
      <p>Mercedes were the best team of 2026 by a long way: 191 points clear in the constructors' championship, with Antonelli 101 points clear in the drivers'. Even so, the season ended with a reminder of how strong Verstappen still is in a close race. He was on the wrong tyre in the middle stint, looked out of contention, and still won with two late moves at the same corner. For McLaren, losing third by one point after a penalty on the second-last lap is a painful way to end the year. The result of their petition is the last thing still open from 2026.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who won the 2026 Abu Dhabi Grand Prix?</h3>
      <p>Max Verstappen (Red Bull), ahead of Oscar Piastri (McLaren) and Kimi Antonelli (Mercedes).</p>
      <h3>Why was Lando Norris penalised in Abu Dhabi?</h3>
      <p>He left the track at Turn 6 while fighting George Russell on the second-last lap, and the stewards ruled that he gained a lasting advantage. He was given five seconds, which dropped him from fourth to fifth.</p>
      <h3>Who finished third in the 2026 constructors' championship?</h3>
      <p>Red Bull, with 485 points, one ahead of McLaren. McLaren have asked for a review of the Norris penalty.</p>
      <h3>Who won the 2026 Formula 1 world championship?</h3>
      <p>Kimi Antonelli of Mercedes, with 442 points. He clinched the title at the Mexico City Grand Prix.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Verstappen passed Piastri on lap 57 of 58 to win the season finale.</li>
        <li>Hadjar took his first career pole but finished eighth after early damage.</li>
        <li>A five-second penalty for Norris gave Red Bull third in the constructors' championship by one point.</li>
        <li>Antonelli finished the season on 442 points, 101 ahead of Verstappen.</li>
      </ul>
      <p><em>Results, times, penalties and quotes are from the sources below. Sources differ on a few lap numbers for the pit stops, and we have used the laps given by Formula 1 and Sky Sports. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'f1-2026-qatar-result',
    slug: 'qatar-grand-prix-2026-result-antonelli-leads-a-mercedes-one-two-as-russell-takes-third-in-the-standings',
    sources: [
      {
        publisher: 'Formula 1',
        title: 'Formula 1 Qatar Airways Qatar Grand Prix 2026 - Race Result',
        url: 'https://www.formula1.com/en/results/2026/races/1301/qatar/race-result',
        note: 'Official race classification',
      },
      {
        publisher: 'Wikipedia',
        title: '2026 Qatar Grand Prix',
        url: 'https://en.wikipedia.org/wiki/2026_Qatar_Grand_Prix',
        note: 'Qualifying times, Russell’s floor damage and pit stops',
      },
      {
        publisher: 'Yahoo Sports',
        title: 'F1 Standings and Results after the 2026 Qatar Grand Prix',
        url: 'https://sports.yahoo.com/f1/articles/f1-standings-results-2026-qatar-181540785.html',
        note: 'Championship standings after the race',
      },
      {
        publisher: 'RaceFans',
        title: '2026 Qatar Grand Prix race result and championship points',
        url: 'https://www.racefans.net/2026/11/29/2026-qatar-grand-prix-race-result-and-championship-points/',
        note: 'Championship points',
      },
    ],
    title: 'Qatar Grand Prix 2026 Result: Antonelli Leads a Mercedes One-Two as Russell Takes Third in the Standings',
    category: 'sports',
    categoryLabel: 'Formula 1',
    authorId: 'elvis',
    publishedAt: '2026-12-12T06:30:00Z',
    tags: ['Formula 1', 'Qatar Grand Prix', 'Kimi Antonelli', 'George Russell', 'Oscar Piastri', 'Max Verstappen', 'Mercedes', 'Red Bull', 'McLaren'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/2026_Chinese_GP_-_Mercedes_-_Kimi_Antonelli_-_Qualifying.jpg/1280px-2026_Chinese_GP_-_Mercedes_-_Kimi_Antonelli_-_Qualifying.jpg',
    imageAlt: 'Kimi Antonelli driving his Mercedes during qualifying at the 2026 Chinese Grand Prix',
    imageCredit: 'Photo: Liauzh / CC BY 4.0 via Wikimedia Commons (taken at the 2026 Chinese Grand Prix)',
    summary:
      'Kimi Antonelli won the Qatar Grand Prix by 31 seconds after pole-sitter George Russell damaged his floor on lap 2. Russell still finished second and moved up to third in the drivers’ standings, while Red Bull and McLaren left Lusail level on points.',
    body: `
      <p>Kimi Antonelli won the Qatar Grand Prix at the Lusail International Circuit on Sunday 29 November. George Russell was second, giving Mercedes their fourth one-two finish of the season. Oscar Piastri was third for McLaren. Antonelli won by 31.476 seconds and also set the fastest lap of the race.</p>
      <p>In our <a href="/article/qatar-grand-prix-2026-preview-mercedes-fly-in-practice-as-tyre-limits-force-two-stops">preview</a>, Mercedes were the clear favourites after Friday practice, and a 27-lap limit on every set of tyres meant every driver had to stop at least twice. Both of those things shaped the race.</p>

      <h2>Russell on Pole</h2>
      <p>Russell took pole with a lap of 1:21.695. Antonelli was second, 0.128 seconds slower. The McLarens filled the second row, Lando Norris ahead of Piastri, and the Red Bulls were on the third row, with Isack Hadjar ahead of Max Verstappen. Charles Leclerc qualified seventh and Lewis Hamilton ninth.</p>

      <h2>Debris Costs Russell the Win</h2>
      <p>Russell led at the start, but on lap 2 he ran over debris and damaged the floor of his car. He kept going, but his second pit stop was long because the team tried to clear the debris from the car. Antonelli took the lead and pulled away. By the finish he was more than half a minute ahead.</p>
      <p>Behind them, the fight for third was close. Piastri finished 1.2 seconds ahead of Verstappen. Norris made his second stop late, on lap 38, came out fifth and could not find a way past Verstappen.</p>

      <h2>Race Result (Top Ten)</h2>
      <ol>
        <li>Kimi Antonelli (Mercedes), 1:23:58.209</li>
        <li>George Russell (Mercedes), +31.476s</li>
        <li>Oscar Piastri (McLaren), +33.017s</li>
        <li>Max Verstappen (Red Bull), +34.254s</li>
        <li>Lando Norris (McLaren), +39.131s</li>
        <li>Lewis Hamilton (Ferrari), +57.518s</li>
        <li>Charles Leclerc (Ferrari), +58.001s</li>
        <li>Isack Hadjar (Red Bull), +59.323s</li>
        <li>Liam Lawson (Racing Bulls), +1 lap</li>
        <li>Gabriel Bortoleto (Audi), +1 lap</li>
      </ol>

      <h2>What It Means for the Standings</h2>
      <p>Verstappen's fourth place made sure of second place in the drivers' championship. More interesting was the fight for third. Before the race, Hamilton led Russell and Norris by three points. Russell's 18 points for second lifted him seven points clear.</p>
      <p>Drivers' standings after Qatar:</p>
      <ol>
        <li>Kimi Antonelli (Mercedes), 427</li>
        <li>Max Verstappen (Red Bull), 316</li>
        <li>George Russell (Mercedes), 282</li>
        <li>Lewis Hamilton (Ferrari), 275</li>
        <li>Lando Norris (McLaren), 274</li>
      </ol>
      <p>Constructors: Mercedes 709, Ferrari 531, Red Bull 456, McLaren 456. McLaren scored 25 points to Red Bull's 16, so the nine-point gap between them disappeared. Third place in the constructors' championship went to the final race in Abu Dhabi.</p>

      <h2>Our Read</h2>
      <p>Mercedes' pace advantage from Friday was real. Even with a damaged car, Russell finished well clear of everyone except his team-mate. The 27-lap tyre limit did not cause the chaos some expected, but the timing of stops still mattered: Norris's late stop left him stuck behind Verstappen, and that cost McLaren the chance to go to Abu Dhabi ahead of Red Bull.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who won the 2026 Qatar Grand Prix?</h3>
      <p>Kimi Antonelli (Mercedes), ahead of George Russell (Mercedes) and Oscar Piastri (McLaren).</p>
      <h3>Who was on pole in Qatar?</h3>
      <p>George Russell, with a lap of 1:21.695.</p>
      <h3>Why did Russell not win from pole?</h3>
      <p>He damaged the floor of his car on debris on lap 2, and his second pit stop was slow because the team tried to remove the debris.</p>
      <h3>What were the constructors' standings after Qatar?</h3>
      <p>Mercedes 709, Ferrari 531, and Red Bull and McLaren level on 456.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Antonelli won by 31.476 seconds for Mercedes' fourth one-two of 2026.</li>
        <li>Russell finished second despite floor damage and moved up to third in the drivers' standings.</li>
        <li>Verstappen's fourth place made sure of second in the championship.</li>
        <li>Red Bull and McLaren went to the final race level on 456 points.</li>
      </ul>
      <p><em>Results, times and standings are from the sources below. We published this report after the Abu Dhabi finale. You can read how the season ended in our <a href="/article/abu-dhabi-grand-prix-2026-result-verstappen-wins-the-finale-as-norris-penalty-hands-red-bull-third">Abu Dhabi report</a>. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'ucl-2026-27-md6-results',
    slug: 'champions-league-matchday-6-results-real-madrid-win-at-arsenal-slavia-score-five-in-munich-porto-beat-liverpool',
    sources: [
      {
        publisher: 'OneFootball',
        title: 'How the Champions League table looks after matchday 6',
        url: 'https://onefootball.com/en/news/how-the-champions-league-table-looks-after-matchday-6-43931597',
        note: 'All 18 results and the full 36-team table',
      },
      {
        publisher: 'PSG Talk (Paris Fans)',
        title: 'Champions League - Matchday 6 results and standings',
        url: 'https://en.parisfans.fr/champions-league-matchday-6-results-and-standings-2.html',
        note: 'All 18 results with home and away teams',
      },
      {
        publisher: 'Zamin.uz',
        title: '“Napoli” win, “PSG” drop points: Matchday 6 results in the Champions League',
        url: 'https://zamin.uz/en/sport/229288-napoli-win-psg-drop-points-matchday-6-results-in-the-champions-league.html',
        note: 'Goalscorers for the Tuesday games',
      },
      {
        publisher: 'Archysport',
        title: 'Champions League Standings After Matchday 6: Real Madrid Leads, Barcelona Second, PSG Third',
        url: 'https://www.archysport.com/2026/12/champions-league-standings-after-matchday-6-real-madrid-leads-barcelona-second-psg-third/',
        note: 'Points check for the top of the table',
      },
    ],
    title: 'Champions League Matchday 6 Results: Real Madrid Win at Arsenal, Slavia Score Five in Munich, Porto Beat Liverpool',
    category: 'football',
    categoryLabel: 'Champions League',
    authorId: 'elvis',
    publishedAt: '2026-12-12T07:30:00Z',
    tags: ['Football', 'Champions League', 'Real Madrid', 'Arsenal', 'Barcelona', 'Manchester City', 'Bayern Munich', 'Liverpool', 'Aston Villa', 'Paris Saint-Germain'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Arsenal_FC%2C_Emirates_stadium_01.jpg/1280px-Arsenal_FC%2C_Emirates_stadium_01.jpg',
    imageAlt: 'The Emirates Stadium in north London, home of Arsenal',
    imageCredit: 'Photo: Ank Kumar / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'Real Madrid won 4–2 at Arsenal and have 18 points from six games. Slavia Prague beat Bayern 5–3 in Munich, Porto won at Anfield, and Barcelona pushed Manchester City out of the top eight. All 18 results and the new table.',
    body: `
      <p>Matchday 6 of the Champions League league phase was played on Tuesday 8 and Wednesday 9 December. Real Madrid are still perfect after six games. Bayern Munich lost 5–3 at home to Slavia Prague, and three English clubs were beaten.</p>
      <p>After <a href="/article/champions-league-matchday-5-results-real-madrid-stay-perfect-liverpool-win-in-brugge-lille-stun-bayern">Matchday 5</a>, Real Madrid led Paris Saint-Germain by two points. They now lead Barcelona by three and PSG by four.</p>

      <h2>All 18 Results</h2>
      <h3>Tuesday 8 December</h3>
      <ul>
        <li>Viking 3–2 Feyenoord</li>
        <li>Villarreal 4–2 Sabah</li>
        <li>AEK Athens 3–3 Galatasaray</li>
        <li>Roma 0–0 Sporting CP</li>
        <li>Aston Villa 1–1 Paris Saint-Germain</li>
        <li>Barcelona 2–1 Manchester City</li>
        <li>Bayern Munich 3–5 Slavia Prague</li>
        <li>Manchester United 1–1 RB Leipzig</li>
        <li>Napoli 2–1 Club Brugge</li>
      </ul>
      <h3>Wednesday 9 December</h3>
      <ul>
        <li>Real Betis 0–0 Como</li>
        <li>Slovan Bratislava 0–3 Shakhtar Donetsk</li>
        <li>Liverpool 1–2 Porto</li>
        <li>Arsenal 2–4 Real Madrid</li>
        <li>Borussia Dortmund 2–1 Inter</li>
        <li>PSV Eindhoven 1–1 Atlético Madrid</li>
        <li>Stuttgart 0–1 Lille</li>
        <li>LASK 2–2 Fenerbahçe</li>
        <li>Lens 4–0 Bodø/Glimt</li>
      </ul>

      <h2>Real Madrid Six From Six</h2>
      <p>Real Madrid won 4–2 at the Emirates Stadium and are the only team with six wins. Their 18 points almost certainly secure a top-eight place, which means a direct route to the round of 16. Arsenal drew with Dortmund on Matchday 5 and lost here, and they have dropped to ninth on 11 points, level with eighth-placed Sporting CP.</p>

      <h2>Slavia Stun Bayern</h2>
      <p>Slavia Prague had only one point before this round. They scored five in Munich to beat Bayern 5–3. It is Bayern's second defeat in a row after their loss at Lille on Matchday 5, and they are now 18th with 8 points. That would put them in the knockout play-offs, not the round of 16.</p>

      <h2>Barcelona Up, City Down</h2>
      <p>Barcelona beat Manchester City 2–1 and moved up to second on 15 points. City are 11th on 10 points and outside the top eight. Paris Saint-Germain needed an 88th-minute equaliser from Willian Pacho to draw 1–1 at Aston Villa, after Leon Goretzka scored for Villa on 35 minutes.</p>

      <h2>Liverpool Beaten at Home</h2>
      <p>Liverpool won 3–0 in Brugge on Matchday 5 but lost 2–1 at Anfield to Porto. They are still seventh on 12 points, but only one point above ninth. Manchester United drew 1–1 with RB Leipzig and are 20th on 8 points.</p>

      <h2>Other Notable Results</h2>
      <ul>
        <li><strong>Napoli 2–1 Club Brugge:</strong> Rasmus Højlund scored after ten minutes, Tresoldi equalised for Brugge on 36 minutes, and Kevin De Bruyne won it with an 81st-minute penalty.</li>
        <li><strong>AEK Athens 3–3 Galatasaray:</strong> AEK scored in the 92nd minute to save a point. Yılmaz scored twice for Galatasaray.</li>
        <li><strong>Slovan Bratislava 0–3 Shakhtar:</strong> Slovan have lost all six games and are the only team without a point.</li>
      </ul>

      <h2>The Table After Matchday 6</h2>
      <p>The top eight go straight to the round of 16. Teams finishing 9th to 24th go into the knockout play-offs, and the bottom 12 are out.</p>
      <ol>
        <li>Real Madrid, 18</li>
        <li>Barcelona, 15</li>
        <li>Paris Saint-Germain, 14</li>
        <li>Como, 13</li>
        <li>Real Betis, 13</li>
        <li>Borussia Dortmund, 13</li>
        <li>Liverpool, 12</li>
        <li>Sporting CP, 11</li>
        <li>Arsenal, 11</li>
        <li>Aston Villa, 10</li>
        <li>Manchester City, 10</li>
        <li>Galatasaray, 10</li>
        <li>Inter, 9</li>
        <li>Porto, 9</li>
        <li>Club Brugge, 9</li>
        <li>Villarreal, 9</li>
        <li>Fenerbahçe, 9</li>
        <li>Bayern Munich, 8</li>
        <li>Atlético Madrid, 8</li>
        <li>Manchester United, 8</li>
        <li>Shakhtar Donetsk, 7</li>
        <li>LASK, 7</li>
        <li>Stuttgart, 7</li>
        <li>Viking, 7</li>
      </ol>
      <p>Napoli, RB Leipzig, Lille and Bodø/Glimt are also on 7 points but sit 25th to 28th, below the play-off line on the tie-breakers. Below them: Roma 6, Lens 6, PSV 5, Slavia Prague 4, AEK Athens 4, Feyenoord 3, Sabah 3, Slovan Bratislava 0.</p>

      <h2>Our Read</h2>
      <p>With two rounds left, the table is very tight. Only three points separate fourth place from 12th, and eight teams are on 7 points around the play-off line. Real Madrid are almost certain to finish in the top eight. For Arsenal, Manchester City and Aston Villa, the last two games decide whether they skip the play-offs. Bayern's problem is bigger: two defeats in a row have left them closer to the bottom 12 than to the top eight.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who leads the Champions League table after Matchday 6?</h3>
      <p>Real Madrid, with 18 points from six wins. Barcelona are second with 15 and Paris Saint-Germain third with 14.</p>
      <h3>What was the score in Bayern Munich vs Slavia Prague?</h3>
      <p>Slavia Prague won 5–3 in Munich.</p>
      <h3>How many teams qualify for the round of 16?</h3>
      <p>The top eight go straight through. Teams finishing 9th to 24th play in the knockout play-offs.</p>
      <h3>How many matchdays are left in the league phase?</h3>
      <p>Two. Matchdays 7 and 8 are played in January.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Real Madrid won 4–2 at Arsenal and have 18 points from 18.</li>
        <li>Slavia Prague beat Bayern 5–3 in Munich; Bayern are 18th.</li>
        <li>Barcelona beat Manchester City 2–1 and moved up to second; City are 11th.</li>
        <li>Porto won 2–1 at Liverpool, who are still seventh.</li>
      </ul>
      <p><em>Results and the table are from the sources below, which agree on every score. Goalscorers are given only where we could confirm them. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'pl-2026-27-chelsea-3-0-liverpool',
    slug: 'chelsea-3-0-liverpool-caicedo-header-and-late-goals-beat-ten-man-reds',
    sources: [
      {
        publisher: 'Al Jazeera (AFP)',
        title: 'Chelsea beat Liverpool 3-0 as Caicedo shines, but Barcola sent off for Reds',
        url: 'https://www.aljazeera.com/sports/2026/12/5/chelsea-beat-liverpool-3-0-as-caicedo-shines-but-barcola-sent-off-for-reds',
        note: 'Goals, Barcola red card, penalty appeals and league positions',
      },
      {
        publisher: 'Sky Sports',
        title: 'Chelsea 3-0 Liverpool: Moises Caicedo, Emmanuel Emegha and Estevao on target as Blues beat 10-man visitors',
        url: 'https://www.skysports.com/football/chelsea-vs-liverpool/report/559577',
        note: 'Goal minutes and the sending-off',
      },
      {
        publisher: 'World in Sport',
        title: 'Premier League Weekend Round-Up: 5–6 December 2026',
        url: 'https://worldinsport.com/premier-league-weekend-round-up-5-6-december-2026/',
        note: 'Other results and the table after Matchweek 14',
      },
    ],
    title: 'Chelsea 3-0 Liverpool: Caicedo Header and Late Goals Beat Ten-Man Reds',
    category: 'football',
    categoryLabel: 'Premier League',
    authorId: 'elvis',
    publishedAt: '2026-12-12T08:00:00Z',
    tags: ['Football', 'Premier League', 'Chelsea', 'Liverpool', 'Moisés Caicedo', 'Bradley Barcola', 'Xabi Alonso', 'Andoni Iraola'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Chelsea_Football_Club%2C_Stamford_Bridge_%28Ank_kumar%29_06.jpg/1280px-Chelsea_Football_Club%2C_Stamford_Bridge_%28Ank_kumar%29_06.jpg',
    imageAlt: 'Stamford Bridge, home of Chelsea Football Club, in west London',
    imageCredit: 'Photo: Ank Kumar / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'Chelsea beat Liverpool 3-0 at Stamford Bridge. Moisés Caicedo headed the opener, Bradley Barcola was sent off for Liverpool on the hour, and substitutes Emmanuel Emegha and Estêvão scored late. It was Liverpool’s first away league defeat of the season.',
    body: `
      <p>Chelsea beat Liverpool 3-0 at Stamford Bridge on Saturday 5 December. Moisés Caicedo scored with a header in the first half, Liverpool's Bradley Barcola was sent off after an hour, and two substitutes, Emmanuel Emegha and Estêvão, scored in the last ten minutes. It was Liverpool's first away defeat in the Premier League this season.</p>
      <p>Two weeks earlier, Chelsea <a href="/article/chelsea-1-4-leeds-okafor-double-ends-a-27-year-wait-at-stamford-bridge">lost 4-1 at home to Leeds</a>, and Xabi Alonso said his team were in "a fragile moment". This was their second league win in four days, after a 2-1 win over Crystal Palace on Wednesday that came from two goals in stoppage time.</p>

      <h2>The Goals</h2>
      <ul>
        <li><strong>17' Moisés Caicedo, 1-0.</strong> Pedro Neto's corner reached the six-yard box and Caicedo headed it past Alisson Becker.</li>
        <li><strong>82' Emmanuel Emegha, 2-0.</strong> Cole Palmer's shot hit the post and the rebound fell to Emegha, who tapped it in.</li>
        <li><strong>87' Estêvão, 3-0.</strong> The Brazilian ran through and rolled a calm finish past Alisson.</li>
      </ul>

      <h2>Barcola's Red Card</h2>
      <p>Barcola was first booked for kicking the ball away in frustration after a poor touch took it out of play. On the hour, chasing back towards his own penalty area, he pulled down Pep Chavarria from behind and got a second yellow card. Liverpool played the last 30 minutes with ten men.</p>

      <h2>Other Key Moments</h2>
      <ul>
        <li>In the first minute, Florian Wirtz ran through Chelsea's defence and forced a save from Emiliano Martínez.</li>
        <li>Chelsea wanted a penalty when Danny Welbeck went down after contact with Virgil van Dijk. The referee said no.</li>
        <li>A Chelsea appeal for handball against Milos Kerkez was also turned down, and VAR did not step in.</li>
        <li>Before Emegha's goal, Palmer had already hit the post once. Alisson also saved a free kick from Morgan Rogers.</li>
      </ul>

      <h2>The Table</h2>
      <p>Arsenal drew 1-1 at Tottenham on Sunday. Their lead over Liverpool is now six points. The top eight after Matchweek 14:</p>
      <ol>
        <li>Arsenal, 31</li>
        <li>Manchester City, 27</li>
        <li>Liverpool, 25</li>
        <li>Brighton, 24</li>
        <li>Leeds United, 23</li>
        <li>Brentford, 22</li>
        <li>Chelsea, 22</li>
        <li>Bournemouth, 22</li>
      </ol>
      <p>Chelsea were sixth after Saturday's games and finished the weekend seventh on goal difference. They are three points behind Liverpool. World in Sport called it Chelsea's biggest league win over Liverpool in 21 years. Chelsea won 4-1 at Anfield in October 2005.</p>

      <h2>Other Matchweek 14 Results</h2>
      <ul>
        <li>Aston Villa 3-3 Crystal Palace</li>
        <li>Bournemouth 0-2 Hull City</li>
        <li>Leeds United 2-1 Ipswich Town</li>
        <li>Manchester United 3-1 Coventry City</li>
        <li>Nottingham Forest 0-0 Brighton</li>
        <li>Brentford 1-1 Manchester City</li>
        <li>Everton 2-2 Fulham</li>
        <li>Newcastle United 0-1 Sunderland</li>
        <li>Tottenham 1-1 Arsenal</li>
      </ul>

      <h2>Our Read</h2>
      <p>Two weeks after the Leeds defeat, this was a much better Chelsea. They took the lead from a set piece, kept Liverpool quiet and used the bench well: both late goals came from substitutes. Liverpool had chances early on, but Barcola's two bookings, both avoidable, ended any hope of a comeback. Four days later Liverpool also lost at home to Porto in the Champions League. They are now six points behind Arsenal in the league.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who scored in Chelsea vs Liverpool?</h3>
      <p>Moisés Caicedo (17'), Emmanuel Emegha (82') and Estêvão (87') scored for Chelsea.</p>
      <h3>Why was Bradley Barcola sent off?</h3>
      <p>He was shown a second yellow card on the hour for pulling down Pep Chavarria. His first booking was for kicking the ball away.</p>
      <h3>Where are Chelsea and Liverpool in the table?</h3>
      <p>After Matchweek 14, Liverpool are third on 25 points and Chelsea seventh on 22.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Chelsea beat Liverpool 3-0, their second league win in four days.</li>
        <li>Caicedo's header put Chelsea ahead; substitutes Emegha and Estêvão scored late.</li>
        <li>Barcola was sent off for two yellow cards after an hour.</li>
        <li>Liverpool lost away in the league for the first time this season and are six points behind Arsenal.</li>
      </ul>
      <p><em>Goals, cards and incidents are from the sources below. The 21-year claim is from World in Sport. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'f1-2026-qatar-preview',
    slug: 'qatar-grand-prix-2026-preview-mercedes-fly-in-practice-as-tyre-limits-force-two-stops',
    sources: [
      {
        publisher: 'PlanetF1',
        title: 'Qatar GP: FIA takes action after red flags as Antonelli tops FP2',
        url: 'https://www.planetf1.com/news/2026-qatar-grand-prix-fp2-report',
        note: 'FP2 report, red flags, session extension and team radio quotes',
      },
      {
        publisher: 'PlanetF1',
        title: 'F1 results: Qatar Grand Prix 2026 - FP2 (Lusail)',
        url: 'https://www.planetf1.com/news/f1-results-qatar-grand-prix-2026-fp2-lusail',
        note: 'FP2 times and gaps',
      },
      {
        publisher: 'PlanetF1',
        title: 'F1 takes unprecedented action',
        url: 'https://www.planetf1.com/news/fia-qatar-grand-prix-2026-pirelli-tyres',
        note: '27-lap stint limit, tyre compounds and minimum pressures',
      },
      {
        publisher: 'Autosport',
        title: 'What we learned from Friday practice at the 2026 F1 Qatar GP',
        url: 'https://www.autosport.com/f1/news/what-we-learned-from-friday-practice-at-the-2026-f1-qatar-gp/10878447/',
        note: 'Long-run pace, race distance and quotes from Norris, Verstappen and Leclerc',
      },
      {
        publisher: 'Motorsport Week',
        title: 'F1 2026 Qatar Grand Prix - FP1 Results',
        url: 'https://www.motorsportweek.com/2026/11/27/f1-2026-qatar-grand-prix-fp1-results/',
        note: 'FP1 times',
      },
      {
        publisher: 'RaceFans',
        title: '2026 Las Vegas Grand Prix race result and championship points',
        url: 'https://www.racefans.net/2026/11/22/2026-las-vegas-grand-prix-race-result-and-championship-points/',
        note: 'Championship standings before Qatar',
      },
    ],
    title: 'Qatar Grand Prix 2026 Preview: Mercedes Fly in Practice as Tyre Limits Force Two Stops',
    category: 'sports',
    categoryLabel: 'Formula 1',
    authorId: 'elvis',
    publishedAt: '2026-11-28T16:00:00Z',
    tags: ['Formula 1', 'Qatar Grand Prix', 'Kimi Antonelli', 'Max Verstappen', 'Lando Norris', 'Mercedes', 'Red Bull', 'McLaren', 'Pirelli'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/WTCC_2016%2C_Qatar.jpg/1280px-WTCC_2016%2C_Qatar.jpg',
    imageAlt: 'Touring cars racing under floodlights at the Lusail International Circuit in Qatar',
    imageCredit: 'Photo: Dmitry Racer / CC BY-SA 4.0 via Wikimedia Commons (taken at the 2016 WTCC race at Lusail)',
    summary:
      'Kimi Antonelli topped both Friday practice sessions in Qatar. A 27-lap limit on every set of tyres makes Sunday’s 57-lap race a two-stop race at least, and Red Bull and McLaren arrive nine points apart in the fight for third.',
    body: `
      <p>Formula 1's second-last race of 2026 is the Qatar Grand Prix at the Lusail International Circuit. Qualifying is on Saturday 28 November at 18:00 UTC (21:00 in Qatar), and the 57-lap race is on Sunday 29 November at 16:00 UTC. Both championships are already decided, but there is still a lot to race for, and Friday showed that the tyres could decide it.</p>

      <h2>Mercedes on Top on Friday</h2>
      <p>Champion Kimi Antonelli was fastest in both practice sessions, and George Russell was second both times. In FP1, Antonelli was half a second clear of Russell. Isack Hadjar's Red Bull was third, ahead of Lando Norris and Oscar Piastri.</p>
      <p>The top ten in FP2:</p>
      <ol>
        <li>Kimi Antonelli (Mercedes), 1:23.077</li>
        <li>George Russell (Mercedes), +0.127s</li>
        <li>Lando Norris (McLaren), +0.445s</li>
        <li>Oscar Piastri (McLaren), +0.472s</li>
        <li>Max Verstappen (Red Bull), +0.499s</li>
        <li>Isack Hadjar (Red Bull), +0.506s</li>
        <li>Charles Leclerc (Ferrari), +1.022s</li>
        <li>Lewis Hamilton (Ferrari), +1.139s</li>
        <li>Liam Lawson (Racing Bulls), +1.348s</li>
        <li>Arvid Lindblad (Racing Bulls), +1.470s</li>
      </ol>
      <p>Antonelli set his time on the medium tyre, not the soft. The gap may be even bigger than it looks. "Mercedes are just a different level comparing to everyone else," Norris said, according to Autosport. He put the gap at "about seven tenths a lap".</p>

      <h2>Red Flags and a Longer Session</h2>
      <p>FP2 was stopped twice. Drivers kept running wide through the gravel and dragging stones onto the track, and Pierre Gasly's Alpine got stuck in the gravel at Turn 14. The FIA added 13 minutes to the session to make up for the lost time. Late in the session Hamilton stopped on track. "I've lost the engine," he said on the radio, as reported by PlanetF1.</p>
      <p>The stewards also looked at a moment on the main straight between Hamilton and Verstappen. It was noted for possible erratic driving, but they took no further action.</p>

      <h2>The Tyre Rule That Shapes the Race</h2>
      <p>Lusail is very hard on tyres. Pirelli, in agreement with the FIA, has set a maximum stint of 27 laps for each set of tyres. With 57 laps to run, nobody can finish the race with only one stop, so every driver must stop at least twice. Pirelli has brought its three hardest compounds, and the FIA has set the minimum front tyre pressure at 29 psi.</p>
      <p>After Friday, Pirelli told Autosport that even 20 laps on one set "might be difficult" and that some teams might try three stops. A safety car at the wrong moment could ruin a team's plan, because drivers cannot stretch a set past 27 laps to save time.</p>

      <h2>Red Bull vs McLaren for Third</h2>
      <p>Red Bull lead McLaren by nine points in the constructors' championship, 440 to 431, after McLaren put both cars on the podium in Las Vegas. On one-lap pace on Friday, McLaren were just ahead. On the long runs, Autosport's data had Verstappen about 0.2 seconds a lap faster than Norris. McLaren also plan to use a newer floor from Saturday.</p>
      <p>Verstappen was not happy with his car on Friday. "It's just a bit too disconnected at the moment, so we just need to try and bring the balance together," he said, according to Autosport.</p>

      <h2>Ferrari Struggling</h2>
      <p>Ferrari were about a second slower than Mercedes in FP2, and well behind the other top teams. "I really think there's an outlier that we need to find," Leclerc said, according to Autosport. After their collision in Las Vegas, both drivers need a clean weekend. Hamilton is third in the drivers' standings, but only three points ahead of Russell and Norris.</p>

      <h2>The Standings</h2>
      <p>Drivers' standings before Qatar:</p>
      <ol>
        <li>Kimi Antonelli (Mercedes), 402</li>
        <li>Max Verstappen (Red Bull), 304</li>
        <li>Lewis Hamilton (Ferrari), 267</li>
        <li>George Russell (Mercedes), 264</li>
        <li>Lando Norris (McLaren), 264</li>
        <li>Charles Leclerc (Ferrari), 250</li>
      </ol>
      <p>Constructors: Mercedes 666, Ferrari 517, Red Bull 440, McLaren 431.</p>

      <h2>Our Read</h2>
      <p>On Friday's pace, Mercedes are the clear favourites for pole and the win. The race itself may be less simple. With a hard limit on every stint, the timing of stops and any safety car will matter more than usual, and that could give Red Bull or McLaren a chance. The most interesting fight is for third in the drivers' standings: Hamilton, Russell and Norris are within three points of each other, and Russell has the fastest car of the three. If Mercedes finish one-two, Russell could take third place before the final race in Abu Dhabi.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>When is the 2026 Qatar Grand Prix?</h3>
      <p>Sunday 29 November 2026 at 16:00 UTC. Qualifying is on Saturday 28 November at 18:00 UTC.</p>
      <h3>How many laps is the Qatar Grand Prix?</h3>
      <p>57 laps of the Lusail International Circuit.</p>
      <h3>Why must drivers stop twice in Qatar?</h3>
      <p>Pirelli and the FIA have set a limit of 27 laps on each set of tyres. Two stints of 27 laps add up to only 54, so at least three stints, and two stops, are needed.</p>
      <h3>Who was fastest in Qatar practice?</h3>
      <p>Kimi Antonelli topped both FP1 and FP2, with team-mate George Russell second in each.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Antonelli led both Friday sessions, with Russell second.</li>
        <li>A 27-lap tyre limit means at least two stops for every driver.</li>
        <li>Red Bull lead McLaren by nine points for third in the constructors' standings.</li>
        <li>Hamilton, Russell and Norris are covered by three points in the fight for third in the drivers' standings.</li>
      </ul>
      <p><em>Times, rules, standings and quotes are from the sources below. The "Our Read" section is analysis. Qualifying had not taken place when this was published.</em></p>
    `,
  },
  {
    id: 'ucl-2026-27-md5-results',
    slug: 'champions-league-matchday-5-results-real-madrid-stay-perfect-liverpool-win-in-brugge-lille-stun-bayern',
    sources: [
      {
        publisher: 'UEFA',
        title: 'Champions League fixtures and results',
        url: 'https://www.uefa.com/uefachampionsleague/fixtures-results/#/d/2026-11-25',
        note: 'Official fixture list for Matchday 5',
      },
      {
        publisher: 'WOL',
        title: 'Champions League standings after matchday 5: Real Madrid lead PSG by two points; Barcelona and Liverpool climb',
        url: 'https://www.wol.com/2026/11/26/champions-league-standings-after-matchday-5-real-madrid-lead-psg-by-two-points-barcelona-and-liverpool-climb/',
        note: 'Results, Real Madrid scorers and the table',
      },
      {
        publisher: 'NigFooty',
        title: 'UEFA Champions League Matchday 5 Results and Updated League Phase Table',
        url: 'https://www.nigfooty.com/2026/11/uefa-champions-league-matchday-5.html',
        note: 'All 18 results and the full 36-team table',
      },
      {
        publisher: 'Stadium Rant',
        title: 'Champions League Matchday 5 Takeaways: Real Madrid Hit 15 Points As Como Rise And Bayern Stumble',
        url: 'https://www.stadiumrant.com/champions-league-matchday-5-takeaways/',
        note: 'All 18 results and match details',
      },
      {
        publisher: 'Zamin.uz',
        title: 'UCL Matchday 5: Bayern loses, PSG and MU draw, Liverpool secures a big win',
        url: 'https://zamin.uz/en/sport/228076-ucl-matchday-5-bayern-loses-psg-and-mu-draw-liverpool-secures-a-big-win.html',
        note: 'Goalscorers and minutes for the Wednesday games',
      },
    ],
    title: 'Champions League Matchday 5 Results: Real Madrid Stay Perfect, Liverpool Win in Brugge, Lille Stun Bayern',
    category: 'football',
    categoryLabel: 'Champions League',
    authorId: 'elvis',
    publishedAt: '2026-11-28T15:45:00Z',
    tags: ['Football', 'Champions League', 'Real Madrid', 'Liverpool', 'Bayern Munich', 'Paris Saint-Germain', 'Manchester United', 'Arsenal', 'Manchester City'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Estadio_Santiago_Bernab%C3%A9u_Madrid.jpg/1280px-Estadio_Santiago_Bernab%C3%A9u_Madrid.jpg',
    imageAlt: 'The Santiago Bernabéu stadium in Madrid, home of Real Madrid',
    imageCredit: 'Photo: Zoser / CC BY 4.0 via Wikimedia Commons',
    summary:
      'Real Madrid beat PSV 5–1 and are the only team with five wins. Liverpool won 3–0 at Club Brugge, Lille came from behind to beat Bayern, and PSG and Manchester United both drew 2–2. All 18 results and the new table.',
    body: `
      <p>Matchday 5 of the Champions League league phase was played on Tuesday 24 and Wednesday 25 November. Real Madrid are now the only team that has won every game. Paris Saint-Germain dropped their first points, Liverpool won the big game between two teams on 9 points, and Bayern Munich lost at Lille.</p>
      <p>In our <a href="/article/champions-league-matchday-5-preview-brugge-vs-liverpool-city-vs-napoli-and-the-race-for-the-top-eight">preview</a>, nine teams were level on 9 points around the top-eight line. After this round, that group has split apart.</p>

      <h2>All 18 Results</h2>
      <h3>Tuesday 24 November</h3>
      <ul>
        <li>Bodø/Glimt 1–0 LASK</li>
        <li>Galatasaray 1–0 Aston Villa</li>
        <li>Arsenal 1–1 Borussia Dortmund</li>
        <li>Como 1–0 AEK Athens</li>
        <li>Feyenoord 0–1 Porto</li>
        <li>Manchester City 2–2 Napoli</li>
        <li>RB Leipzig 3–1 Lens</li>
        <li>Real Madrid 5–1 PSV Eindhoven</li>
        <li>Slovan Bratislava 0–2 Real Betis</li>
      </ul>
      <h3>Wednesday 25 November</h3>
      <ul>
        <li>Sabah 1–4 Barcelona</li>
        <li>Slavia Prague 0–1 Villarreal</li>
        <li>Atlético Madrid 2–0 Viking</li>
        <li>Club Brugge 0–3 Liverpool</li>
        <li>Inter 2–0 Stuttgart</li>
        <li>Shakhtar Donetsk 0–1 Fenerbahçe</li>
        <li>Lille 2–1 Bayern Munich</li>
        <li>Paris Saint-Germain 2–2 Roma</li>
        <li>Sporting CP 2–2 Manchester United</li>
      </ul>

      <h2>The Big Stories</h2>
      <h3>Real Madrid 5–1 PSV</h3>
      <p>PSV scored first in Madrid, but Real Madrid answered with five goals. Federico Valverde, Jude Bellingham and Vinícius Júnior scored once each, and Kylian Mbappé scored twice. Madrid now have 15 points from 15.</p>
      <h3>Club Brugge 0–3 Liverpool</h3>
      <p>This was the only game between two teams level on 9 points, and Liverpool won it easily. Alexander Isak scored in the 12th minute. Florian Wirtz added a second in the 79th minute, and Isak scored again three minutes later. Liverpool move up to fifth. Brugge drop to 13th.</p>
      <h3>Paris Saint-Germain 2–2 Roma</h3>
      <p>PSG had won all four games before this one. Mario Hermoso gave Roma the lead after five minutes. Illia Zabarnyi and Ousmane Dembélé, from a penalty, turned it around for PSG, but Donyell Malen scored a penalty in the 78th minute to earn Roma a draw. PSG are second, two points behind Madrid.</p>
      <h3>Lille 2–1 Bayern Munich</h3>
      <p>Lille had only one point before this game. Dayot Upamecano put Bayern ahead after 15 minutes, but Lille scored twice in three minutes in the second half: first Ayase Ueda, then an own goal by Aleksandar Pavlović. Bayern stay on 8 points and are 15th, outside the top eight.</p>
      <h3>Sporting CP 2–2 Manchester United</h3>
      <p>Bruno Fernandes scored twice for United early in the second half, one from a penalty, to cancel out Sporting's first-half penalty. Sporting equalised with ten minutes left. United move to 7 points but are still 19th.</p>
      <h3>Draws for Arsenal and Manchester City</h3>
      <p>Arsenal stay unbeaten after a 1–1 draw with Dortmund, but they slip from third to seventh. Manchester City were held 2–2 at home by Napoli, who started the night with only 3 points. City are eighth, the last place that goes straight to the round of 16.</p>

      <h2>The Table After Matchday 5</h2>
      <ol>
        <li>Real Madrid, 15</li>
        <li>Paris Saint-Germain, 13</li>
        <li>Como, 12</li>
        <li>Barcelona, 12</li>
        <li>Liverpool, 12</li>
        <li>Real Betis, 12</li>
        <li>Arsenal, 11</li>
        <li>Manchester City, 10</li>
        <li>Sporting CP, 10</li>
        <li>Borussia Dortmund, 10</li>
        <li>Aston Villa, 9</li>
        <li>Inter, 9</li>
      </ol>
      <p>Club Brugge (13th) and Galatasaray (14th) also have 9 points. Bayern Munich are 15th with 8, Manchester United 19th with 7, and Napoli 28th with 4.</p>

      <h2>Our Read</h2>
      <p>Three games are left, and the top eight now has a clear shape. Real Madrid and PSG are almost certain to go straight through. Behind them, four teams on 12 points have a small gap to the chasing group. The line at eighth place is very tight, though. Manchester City, Sporting and Dortmund are all on 10 points, with four more teams on 9 and Bayern on 8. Bayern's loss in Lille is the result that stands out. A club used to topping its group now has work to do just to avoid the play-offs. Napoli are in real danger: four points from five games puts them below the top 24, which means they would be knocked out completely.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who is top of the Champions League table?</h3>
      <p>Real Madrid, with 15 points from five wins. PSG are second with 13.</p>
      <h3>Did Liverpool beat Club Brugge?</h3>
      <p>Yes, 3–0 in Belgium. Alexander Isak scored twice and Florian Wirtz once.</p>
      <h3>Who beat Bayern Munich?</h3>
      <p>Lille won 2–1 after Bayern had taken the lead.</p>
      <h3>When is Matchday 6?</h3>
      <p>Tuesday 8 and Wednesday 9 December 2026. The league phase ends on 27 January 2027.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Real Madrid beat PSV 5–1 and are the only team with five wins.</li>
        <li>Liverpool won 3–0 at Club Brugge and moved up to fifth.</li>
        <li>Lille beat Bayern 2–1; Bayern are 15th.</li>
        <li>PSG, Manchester City and Manchester United all drew 2–2.</li>
      </ul>
      <p><em>Results, scorers and the table are from the sources below, which agree on every score. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'pl-2026-27-chelsea-1-4-leeds',
    slug: 'chelsea-1-4-leeds-okafor-double-ends-a-27-year-wait-at-stamford-bridge',
    sources: [
      {
        publisher: 'ESPN',
        title: "Chelsea 1-4 Leeds: Okafor brace powers Farke's side to win - as it happened",
        url: 'https://www.espn.co.uk/football/story/_/id/50548968/chelsea-leeds-united-live-premier-league-updates',
        note: 'Goals, Caicedo injury, first Leeds win at Stamford Bridge since December 1999',
      },
      {
        publisher: 'TNT Sports',
        title: 'Chelsea 1-4 Leeds United - Premier League result as visitors record first league win at Stamford Bridge this century',
        url: 'https://www.tntsports.co.uk/football/premier-league/2026-2027/chelsea-leeds-united_mtc21883119/live-commentary.shtml',
        note: 'Goal minutes, assists, substitutions',
      },
      {
        publisher: 'NBC Sports',
        title: "Chelsea 1-4 Leeds: Xabi Alonso's Blues 'in a fragile moment' as Leeds get 1st Stamford Bridge win since 1999",
        url: 'https://www.nbcsports.com/soccer/live/chelsea-vs-leeds-live-updates-score-goals-highlights-stats-2026-november-21',
        note: 'Penalty incident, Xabi Alonso reaction, other Saturday scores',
      },
      {
        publisher: '101 Great Goals',
        title: 'Chelsea 1-4 Leeds: Visitors end 27-year wait for Stamford Bridge win in style',
        url: 'https://www.101greatgoals.com/football/premier-league/chelsea-leeds-result-report-goals/',
        note: 'Match stats and league table after the game',
      },
    ],
    title: 'Chelsea 1-4 Leeds: Okafor Double Ends a 27-Year Wait at Stamford Bridge',
    category: 'football',
    categoryLabel: 'Premier League',
    authorId: 'elvis',
    publishedAt: '2026-11-22T17:30:00Z',
    tags: ['Football', 'Premier League', 'Chelsea', 'Leeds United', 'Noah Okafor', 'Xabi Alonso', 'Daniel Farke'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Inside_Stamford_Bridge_Stadium_-_Chelsea_v_Peterborough_-_geograph.org.uk_-_5253336.jpg/1280px-Inside_Stamford_Bridge_Stadium_-_Chelsea_v_Peterborough_-_geograph.org.uk_-_5253336.jpg',
    imageAlt: 'The pitch and stands inside Stamford Bridge, home of Chelsea, during an earlier match',
    imageCredit: 'Photo: Richard Humphrey / CC BY-SA 2.0 via Wikimedia Commons (geograph.org.uk)',
    summary:
      'Leeds won 4-1 at Chelsea for their first win at Stamford Bridge since 1999. Noah Okafor scored twice, Leeds moved up to sixth, and Xabi Alonso said his side are in a fragile moment.',
    body: `
      <p>Leeds United won 4-1 at Stamford Bridge on Saturday. It was their first win at Chelsea since December 1999, a wait of almost 27 years. Noah Okafor scored twice, and the win lifted Daniel Farke's team above Chelsea in the Premier League table.</p>

      <h2>The Goals</h2>
      <ul>
        <li><strong>25' Emanuel Emegha (Chelsea), 1-0.</strong> Morgan Rogers set him up. It was Emegha's first Chelsea goal, on his first Premier League start for the club.</li>
        <li><strong>28' Noah Okafor (Leeds), 1-1.</strong> Leeds hit back less than three minutes later with a low finish.</li>
        <li><strong>53' Dominic Calvert-Lewin (Leeds), penalty, 1-2.</strong> VAR ruled that a shot hit Rogers' arm in the box after a long check. Calvert-Lewin scored from the spot.</li>
        <li><strong>58' Noah Okafor (Leeds), 1-3.</strong> An Ethan Ampadu cross reached Okafor in the box and he scored his second.</li>
        <li><strong>90+1' Brenden Aaronson (Leeds), 1-4.</strong> The substitute cut inside and finished from a narrow angle.</li>
      </ul>
      <p>The score was 1-1 at half-time.</p>

      <h2>How Leeds Won It</h2>
      <p>Chelsea had more of the ball, with 56% possession according to 101 Great Goals. Leeds made better chances. They had 20 shots to Chelsea's 14, and 8 on target to Chelsea's 3. The expected goals figure was 2.37 for Leeds and 0.6 for Chelsea. Chelsea also lost Moises Caicedo to injury after about 22 minutes, and Jordan Henderson came on.</p>
      <p>The penalty was the turning point. It came early in the second half after a long VAR review, and NBC Sports called the decision controversial. Within five minutes Okafor had made it 3-1, and Chelsea did not recover.</p>

      <h2>What It Means</h2>
      <p>After Saturday's games, Leeds were sixth with 17 points from 11 matches. Chelsea dropped to eighth on 16 points, with five wins and five defeats.</p>
      <p>Chelsea manager Xabi Alonso told reporters his side are "in a fragile moment" after a good start to the season, according to NBC Sports. For Leeds, it is a big step. Farke's team have lost only two of their first 11 games.</p>

      <h2>Other Saturday Results</h2>
      <p>These are the other Premier League scores from Saturday 21 November, as listed by NBC Sports and ESPN:</p>
      <ul>
        <li>Manchester City 1-1 Fulham</li>
        <li>Bournemouth 2-0 Nottingham Forest</li>
        <li>Aston Villa 0-0 Sunderland</li>
        <li>Coventry City 3-2 Crystal Palace</li>
        <li>Tottenham Hotspur 2-0 Ipswich Town</li>
        <li>Newcastle United 2-2 Arsenal</li>
      </ul>
      <p>Arsenal stayed top with 28 points. Brighton and Manchester City were next on 22, before Sunday's games.</p>

      <h2>Our Read</h2>
      <p>This result says more about Leeds than about one bad day for Chelsea. Leeds were the better side on the numbers, not just on the scoreboard, and Okafor gave them a cutting edge. Chelsea now need a reaction. They have lost five of 11 league games, and Alonso's own words show he knows confidence is low.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>When did Leeds last win at Stamford Bridge before this?</h3>
      <p>In December 1999.</p>
      <h3>Who scored for Leeds against Chelsea?</h3>
      <p>Noah Okafor (two), Dominic Calvert-Lewin (penalty) and Brenden Aaronson.</p>
      <h3>Who manages Chelsea and Leeds?</h3>
      <p>Xabi Alonso manages Chelsea. Daniel Farke manages Leeds.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Leeds won 4-1 at Chelsea, their first win there since 1999.</li>
        <li>Okafor scored twice. Calvert-Lewin and Aaronson also scored.</li>
        <li>Leeds rose to sixth. Chelsea fell to eighth.</li>
        <li>Alonso said Chelsea are "in a fragile moment".</li>
      </ul>
      <p><em>Scores, stats, table positions and quotes are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'f1-2026-las-vegas-result',
    slug: 'las-vegas-grand-prix-2026-result-verstappen-wins-a-wild-race-as-ferrari-collide-again',
    sources: [
      {
        publisher: 'RaceFans',
        title: '2026 Las Vegas Grand Prix race result and championship points',
        url: 'https://www.racefans.net/2026/11/22/2026-las-vegas-grand-prix-race-result-and-championship-points/',
        note: 'Drivers and constructors standings after the race',
      },
      {
        publisher: 'Sky Sports',
        title: "Las Vegas GP: Max Verstappen wins wild race as Ferrari's Lewis Hamilton and Charles Leclerc collide again",
        url: 'https://www.skysports.com/f1/news/13615083/las-vegas-gp-max-verstappen-wins-wild-race-as-ferraris-lewis-hamilton-and-charles-leclerc-collide-again',
        note: 'Race events, lead changes, safety car, quotes from Verstappen and Fred Vasseur',
      },
      {
        publisher: 'The Race',
        title: 'F1 2026 Las Vegas Grand Prix race result with post-race penalties',
        url: 'https://www.the-race.com/formula-1/f1-2026-las-vegas-grand-prix-race-result/',
        note: 'Final classification with gaps and penalties',
      },
      {
        publisher: 'GPFans',
        title: 'F1 Las Vegas Grand Prix results changed as FIA announce post-race penalties',
        url: 'https://www.gpfans.com/en/f1-news/1093250/f1-las-vegas-grand-prix-2026-results-final-classification-all-penalties-applied/?language=en&page=article&uid=1093250',
        note: 'Leclerc and Hadjar penalties and their effect on the order',
      },
    ],
    title: 'Las Vegas Grand Prix 2026 Result: Verstappen Wins a Wild Race as Ferrari Collide Again',
    category: 'sports',
    categoryLabel: 'Formula 1',
    authorId: 'elvis',
    publishedAt: '2026-11-22T16:45:00Z',
    tags: ['Formula 1', 'Las Vegas Grand Prix', 'Max Verstappen', 'Lando Norris', 'Oscar Piastri', 'Ferrari', 'Red Bull', 'McLaren'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/2024_Las_Vegas_Grand_Prix_at_the_Sphere_-_Saturday%2C_November_23%2C_Orbi.jpg/1280px-2024_Las_Vegas_Grand_Prix_at_the_Sphere_-_Saturday%2C_November_23%2C_Orbi.jpg',
    imageAlt: 'The Sphere lit up beside turns seven and eight of the Las Vegas Strip Circuit during the 2024 Las Vegas Grand Prix',
    imageCredit: 'Photo: Nascar9919 / CC BY 4.0 via Wikimedia Commons (taken at the 2024 race)',
    summary:
      'Max Verstappen won his third Las Vegas Grand Prix by 0.639 seconds from Lando Norris after a race full of lead changes. Leclerc was penalised for hitting Hamilton, and McLaren cut Red Bull’s lead for third to nine points.',
    body: `
      <p>Max Verstappen won the 2026 Las Vegas Grand Prix on Saturday night, his third win on the Strip. It was one of the closest races of the year. The top five finished within three seconds, and Verstappen crossed the line just 0.639 seconds ahead of Lando Norris. Oscar Piastri made it two McLarens on the podium.</p>
      <p>"That was crazy. Really, really surreal and something I've never seen before in F1 myself," Verstappen said after the race, as quoted by Sky Sports.</p>

      <h2>Top Ten</h2>
      <p>This is the final order after the stewards' penalties:</p>
      <ol>
        <li>Max Verstappen (Red Bull)</li>
        <li>Lando Norris (McLaren), +0.639s</li>
        <li>Oscar Piastri (McLaren), +1.529s</li>
        <li>Kimi Antonelli (Mercedes), +2.574s</li>
        <li>Pierre Gasly (Alpine), +2.927s</li>
        <li>Franco Colapinto (Alpine), +7.955s</li>
        <li>Lewis Hamilton (Ferrari), +12.795s</li>
        <li>Carlos Sainz (Williams), +12.938s</li>
        <li>George Russell (Mercedes), +13.192s</li>
        <li>Charles Leclerc (Ferrari), +17.554s, including a 10-second penalty</li>
      </ol>
      <p>Arvid Lindblad (Racing Bulls) and Sergio Perez (Cadillac) did not finish. Alex Albon (Williams) did not start.</p>

      <h2>How the Race Went</h2>
      <p>Verstappen kept the lead at the start, but he could not escape. The long straights made overtaking easy, and Sky Sports counted 34 changes of the lead in the 50 laps. George Russell was his main rival for most of the night. The Mercedes driver passed Verstappen again and again, but each time Verstappen came back at him.</p>
      <p>On lap 19, Perez tried to pass Rafael Camara's Haas and the two collided. That brought out the safety car. Lindblad then spun and stopped on track, so the safety car stayed out longer. Racing started again at the end of lap 25.</p>
      <p>Russell's last spell in front ended after lap 37, when Verstappen took the lead back. Then, on lap 48, Russell locked his brakes at Turn 5 while trying to pass his team-mate Antonelli, and hit the barrier. He fell to ninth. On the last lap, Antonelli lifted off the throttle and lost battery deployment, and both McLarens went past him. That is how Norris and Piastri got onto the podium.</p>

      <h2>Ferrari's Bad Night</h2>
      <p>Hamilton and Leclerc started ninth and tenth and touched at the start. With 12 laps to go they were fighting for sixth when Leclerc dived up the inside at Turn 7. The two Ferraris collided and Hamilton spun.</p>
      <p>The stewards blamed Leclerc and gave him a 10-second penalty for causing a collision. He crossed the line seventh but dropped to tenth. Hamilton, who also had a 10-second penalty earlier for leaving the track while passing Norris, recovered to seventh.</p>
      <p>Team principal Fred Vasseur did not hide his anger. "It's completely unacceptable today," he said, according to Sky Sports.</p>

      <h2>Other Penalties</h2>
      <p>Isack Hadjar, Verstappen's Red Bull team-mate, got a 10-second penalty for driving too slowly behind the safety car. It dropped him from 14th to 15th, behind Liam Lawson.</p>

      <h2>The Championships</h2>
      <p>Kimi Antonelli and Mercedes had already won both titles. The fights that remain are for the places behind them.</p>
      <p>Drivers' standings after Las Vegas:</p>
      <ol>
        <li>Kimi Antonelli (Mercedes), 402</li>
        <li>Max Verstappen (Red Bull), 304</li>
        <li>Lewis Hamilton (Ferrari), 267</li>
        <li>George Russell (Mercedes), 264</li>
        <li>Lando Norris (McLaren), 264</li>
        <li>Charles Leclerc (Ferrari), 250</li>
      </ol>
      <p>Verstappen is now 37 points clear of Hamilton in the fight for second. Before this race he led Russell by only 17.</p>
      <p>Constructors' standings: Mercedes 666, Ferrari 517, Red Bull 440, McLaren 431. Red Bull's lead over McLaren for third was 17 points before Vegas. With Norris and Piastri both on the podium and Hadjar outside the points, it is now nine.</p>

      <h2>Our Read</h2>
      <p>This was Verstappen at his best. On a track where a lead is hard to keep, he kept answering every attack and was in front when it mattered. Second place in the championship now looks safe for him. The real fight left is McLaren against Red Bull for third, and with McLaren scoring with both cars and Red Bull mostly relying on Verstappen, nine points with two races left is a very open gap. For Ferrari, a second collision between its own drivers is the story that will follow them to Qatar.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who won the 2026 Las Vegas Grand Prix?</h3>
      <p>Max Verstappen of Red Bull, ahead of Lando Norris and Oscar Piastri of McLaren.</p>
      <h3>Why was Charles Leclerc penalised?</h3>
      <p>The stewards ruled he caused a collision with his team-mate Lewis Hamilton at Turn 7. He got 10 seconds and dropped from seventh to tenth.</p>
      <h3>How many times has Verstappen won in Las Vegas?</h3>
      <p>Three times: 2023, 2025 and 2026. George Russell won in 2024.</p>
      <h3>What races are left in 2026?</h3>
      <p>Qatar on 29 November and Abu Dhabi on 6 December.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Verstappen won by 0.639 seconds from Norris, with Piastri third.</li>
        <li>Leclerc got a 10-second penalty for hitting Hamilton and fell to tenth.</li>
        <li>Verstappen leads the fight for second by 37 points.</li>
        <li>McLaren are now nine points behind Red Bull for third in the constructors' standings.</li>
      </ul>
      <p><em>Results, penalties, standings and quotes are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'f1-2026-las-vegas-preview',
    slug: 'las-vegas-grand-prix-2026-preview-verstappen-chases-a-third-win-on-the-strip',
    sources: [
      {
        publisher: 'Formula 1',
        title: 'NEED TO KNOW: The most important facts, stats and trivia ahead of the 2026 Las Vegas Grand Prix',
        url: 'https://www.formula1.com/en/latest/article/need-to-know-the-most-important-facts-stats-and-trivia-ahead-of-the-2026-las-vegas-grand-prix.6ynxQ4e9Z7F1o2Uijhh1FK',
        note: 'Past winners, poles, lap record, Pirelli tyre notes and team targets',
      },
      {
        publisher: 'Wikipedia',
        title: '2026 Las Vegas Grand Prix',
        url: 'https://en.wikipedia.org/wiki/2026_Las_Vegas_Grand_Prix',
        note: 'Session times, circuit length, tyre compounds and standings before the race',
      },
      {
        publisher: 'ESPN',
        title: 'Las Vegas Grand Prix 2026: Race start time, how to watch, full schedule, predictions',
        url: 'https://www.espn.com/f1/story/_/id/50389130/las-vegas-grand-prix-2026-race-f1-start-s-how-watch-schedule-tv-channel-live-stream-predictions',
        note: 'Weather forecast and Verstappen’s 2026 record',
      },
    ],
    title: 'Las Vegas Grand Prix 2026 Preview: Verstappen Chases a Third Win on the Strip',
    category: 'sports',
    categoryLabel: 'Formula 1',
    authorId: 'elvis',
    publishedAt: '2026-11-20T06:15:00Z',
    tags: ['Formula 1', 'Las Vegas Grand Prix', 'Max Verstappen', 'Lando Norris', 'George Russell', 'Red Bull', 'McLaren'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/2025_Singapore_GP_-_Red_Bull_-_Max_Verstappen_-_FP1.jpg/1280px-2025_Singapore_GP_-_Red_Bull_-_Max_Verstappen_-_FP1.jpg',
    imageAlt: 'Max Verstappen driving his Red Bull under the lights during practice for the 2025 Singapore Grand Prix',
    imageCredit: 'Photo: Liauzh / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'Both 2026 titles are already decided, but Las Vegas still matters: Verstappen leads the fight for second, Red Bull and McLaren are close for third, and it is cold on the Strip. Times, tyres and what to watch.',
    body: `
      <p>Mercedes have already won both championships, but the Las Vegas Grand Prix still has plenty to play for. It is round 22 of 24 and the first race since Lando Norris won in the wet in Brazil. Max Verstappen has won here twice, and he arrives leading the fight for second place in the drivers' standings.</p>

      <h2>When Is It?</h2>
      <p>Las Vegas is a night race. Local time is UTC-8, so most sessions fall on the next day in UTC.</p>
      <ul>
        <li>Practice 1: Thursday 19 November, 16:30 local (00:30 UTC Friday)</li>
        <li>Practice 2: Thursday 19 November, 20:00 local (04:00 UTC Friday)</li>
        <li>Practice 3: Friday 20 November, 16:30 local (00:30 UTC Saturday)</li>
        <li>Qualifying: Friday 20 November, 20:00 local (04:00 UTC Saturday)</li>
        <li>Race: Saturday 21 November, 20:00 local (04:00 UTC Sunday 22 November)</li>
      </ul>
      <p>The race is 50 laps of the 6.201 km Las Vegas Strip Circuit, a total of 309.958 km.</p>

      <h2>What Is Still at Stake</h2>
      <p>Kimi Antonelli is champion with 390 points. Behind him, the fight for second is open:</p>
      <ol>
        <li>Max Verstappen (Red Bull), 279</li>
        <li>George Russell (Mercedes), 262</li>
        <li>Lewis Hamilton (Ferrari), 261</li>
        <li>Charles Leclerc (Ferrari), 249</li>
        <li>Lando Norris (McLaren), 246</li>
      </ol>
      <p>That is five drivers within 33 points, with 75 points left for any one driver over the last three races. In the constructors' standings, Mercedes are champions and Ferrari (510) look safe in second. The closer fight is for third: Red Bull have 415 points and McLaren 398, a gap of 17.</p>

      <h2>The Track</h2>
      <p>The circuit runs along the Strip, past the Bellagio and the Sphere. It has long straights and slow corners, so teams cut downforce for speed. Formula 1's own preview points to the braking zone from Turn 6 into Turn 7 and to Turn 12, which sits between two long straights, as key places on the lap. The run from pole to the first braking point is only 160 metres.</p>
      <p>The weather is a big factor. ESPN's forecast is cold, between 10 and 14°C. Cold air and a smooth street surface make it hard to get heat into the tyres, and that makes the cars feel nervous.</p>

      <h2>Tyres and Strategy</h2>
      <p>Pirelli is bringing its three softest compounds: C3 as the hard, C4 as the medium and C5 as the soft. Pirelli expects one stop to be the fastest plan on paper, and says even the soft could work as a race tyre. It also warns about graining and flat spots under braking. The undercut is less powerful here than at most tracks. A pit stop costs around 20 seconds.</p>
      <p>Safety cars are common. In the three races so far, there was a full Safety Car in one and a Virtual Safety Car in two.</p>

      <h2>Past Winners</h2>
      <ul>
        <li>2023: Max Verstappen (Red Bull), from pole sitter Charles Leclerc</li>
        <li>2024: George Russell (Mercedes), from pole</li>
        <li>2025: Max Verstappen (Red Bull), from pole sitter Lando Norris</li>
      </ul>
      <p>Verstappen also holds the lap record, a 1:33.365.</p>

      <h2>Team News</h2>
      <p>Formula 1 reports that Oscar Piastri is set for a 10-place grid penalty at this race. In first practice, Ryo Hirakawa drives Oliver Bearman's Haas and Dino Beganovic drives Lewis Hamilton's Ferrari. Rafael Camara replaces Esteban Ocon at Haas for the whole weekend.</p>

      <h2>Our Read</h2>
      <p>Verstappen is the man to watch. He has won two of the three races here, he has three wins and 12 podiums this year, and he just drove from 21st to second in Brazil. A third Vegas win would make second place in the championship very hard to take from him. Russell, the 2024 winner, is the most likely driver to stop him. For McLaren, Norris has form after Brazil, but Piastri's penalty makes it harder for the team to close the 17-point gap to Red Bull. Expect cold tyres to cause mistakes in qualifying, and do not be surprised by a safety car.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>What time does the 2026 Las Vegas Grand Prix start?</h3>
      <p>Saturday 21 November at 20:00 local time, which is 04:00 UTC on Sunday 22 November.</p>
      <h3>Who has won the Las Vegas Grand Prix?</h3>
      <p>Max Verstappen in 2023 and 2025, and George Russell in 2024.</p>
      <h3>How many races are left in the 2026 season?</h3>
      <p>Three: Las Vegas, Qatar (29 November) and Abu Dhabi (6 December).</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>The race starts at 04:00 UTC on Sunday 22 November.</li>
        <li>Verstappen leads the fight for second by 17 points from Russell.</li>
        <li>Red Bull lead McLaren by 17 points in the fight for third.</li>
        <li>Pirelli brings C3, C4 and C5, and cold weather will make tyre warm-up hard.</li>
      </ul>
      <p><em>Times, standings, tyre choices and statistics are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'ucl-2026-27-md5-preview',
    slug: 'champions-league-matchday-5-preview-brugge-vs-liverpool-city-vs-napoli-and-the-race-for-the-top-eight',
    sources: [
      {
        publisher: 'UEFA',
        title: '2026/27 Champions League: All the league phase fixtures and results',
        url: 'https://www.uefa.com/uefachampionsleague/news/02a8-2174c9e9019d-f909a77bd77a-1000--2026-27-champions-league-all-the-league-phase-fixtures-a/',
        note: 'Matchday 5 fixtures and kick-off times, league phase dates',
      },
      {
        publisher: 'Wikipedia',
        title: '2026–27 UEFA Champions League league phase',
        url: 'https://en.wikipedia.org/wiki/2026%E2%80%9327_UEFA_Champions_League_league_phase',
        note: 'Qualification rules and the table after Matchday 4',
      },
      {
        publisher: 'NBC Sports',
        title: 'UEFA Champions League 2026-27 league phase table: Latest standings',
        url: 'https://www.nbcsports.com/soccer/news/uefa-champions-league-2026-27-league-phase-table-latest-standings',
        note: 'Table after Matchday 4',
      },
    ],
    title: 'Champions League Matchday 5 Preview: Brugge vs Liverpool, City vs Napoli and the Race for the Top Eight',
    category: 'football',
    categoryLabel: 'Champions League',
    authorId: 'elvis',
    publishedAt: '2026-11-20T06:00:00Z',
    tags: ['Football', 'Champions League', 'Liverpool', 'Manchester City', 'Arsenal', 'Manchester United', 'Club Brugge'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Bruges_Jan_Breydel_Stadium_1.jpg',
    imageAlt: 'The Jan Breydel Stadium, home of Club Brugge',
    imageCredit: 'Photo: Валерий Дед / CC BY 3.0 via Wikimedia Commons',
    summary:
      'Nine teams are level on 9 points just above and below the top-eight line. Matchday 5 on 24 and 25 November includes a direct meeting of two of them, Club Brugge and Liverpool. All 18 fixtures, the table and what is at stake.',
    body: `
      <p>The Champions League league phase returns on Tuesday 24 and Wednesday 25 November after a break of almost three weeks. With four of the eight matchdays played, the table is very tight. Paris Saint-Germain and Real Madrid have won all four of their games, but behind them nine teams are level on 9 points. Only the top eight go straight to the round of 16, so Matchday 5 will start to separate them.</p>

      <h2>What Is at Stake</h2>
      <p>There are 36 teams in one league table, and each plays eight games. When the league phase ends on 27 January 2027:</p>
      <ul>
        <li><strong>1st to 8th:</strong> go straight to the round of 16</li>
        <li><strong>9th to 24th:</strong> play a two-legged knockout play-off for the other eight places</li>
        <li><strong>25th to 36th:</strong> are out of European competition</li>
      </ul>

      <h2>The Table After Matchday 4</h2>
      <p>The top of the table, with points:</p>
      <ol>
        <li>Paris Saint-Germain, 12</li>
        <li>Real Madrid, 12</li>
        <li>Arsenal, 10</li>
        <li>Como, 9</li>
        <li>Barcelona, 9</li>
        <li>Aston Villa, 9</li>
        <li>Manchester City, 9</li>
        <li>Liverpool, 9</li>
        <li>Club Brugge, 9</li>
        <li>Sporting CP, 9</li>
        <li>Real Betis, 9</li>
        <li>Borussia Dortmund, 9</li>
      </ol>
      <p>Every team from fourth to twelfth has 9 points. Bayern Munich are 13th with 8 points after two wins and two draws. Manchester United are 17th with 6 points. Slovan Bratislava are bottom, the only team without a point.</p>

      <h2>Tuesday 24 November</h2>
      <p>Times are in UTC. Add one hour for Central European Time.</p>
      <ul>
        <li>Bodø/Glimt vs LASK, 17:45</li>
        <li>Galatasaray vs Aston Villa, 17:45</li>
        <li>Arsenal vs Borussia Dortmund, 20:00</li>
        <li>Como vs AEK Athens, 20:00</li>
        <li>Feyenoord vs Porto, 20:00</li>
        <li>Manchester City vs Napoli, 20:00</li>
        <li>RB Leipzig vs Lens, 20:00</li>
        <li>Real Madrid vs PSV Eindhoven, 20:00</li>
        <li>Slovan Bratislava vs Real Betis, 20:00</li>
      </ul>

      <h2>Wednesday 25 November</h2>
      <ul>
        <li>Sabah vs Barcelona, 17:45</li>
        <li>Slavia Prague vs Villarreal, 17:45</li>
        <li>Atlético Madrid vs Viking, 20:00</li>
        <li>Club Brugge vs Liverpool, 20:00</li>
        <li>Inter vs Stuttgart, 20:00</li>
        <li>Shakhtar Donetsk vs Fenerbahçe, 20:00</li>
        <li>Lille vs Bayern Munich, 20:00</li>
        <li>Paris Saint-Germain vs Roma, 20:00</li>
        <li>Sporting CP vs Manchester United, 20:00</li>
      </ul>

      <h2>Five Games to Watch</h2>
      <h3>Club Brugge vs Liverpool</h3>
      <p>This is the only game of the round between two teams level on 9 points. Liverpool are eighth and Brugge ninth, and they also have the same goal difference. The winner moves to 12 points and takes a big step towards the top eight. Liverpool come into it after their 3–2 defeat at Fenerbahçe on Matchday 4.</p>
      <h3>Arsenal vs Borussia Dortmund</h3>
      <p>Arsenal are third and still unbeaten, with three wins and a draw in Munich. Dortmund are 12th but also have 9 points, so a win in London would lift them straight into the fight for the top eight.</p>
      <h3>Manchester City vs Napoli</h3>
      <p>City are seventh after winning 3–2 in Leipzig. Napoli have only 3 points and are 27th, below the play-off places. They lost 4–1 in Porto last time and need a result to stay in the top 24.</p>
      <h3>Sporting CP vs Manchester United</h3>
      <p>Sporting are tenth with 9 points. United are 17th with 6 after beating Roma 3–2 on Matchday 4. A win in Lisbon would put United level with Sporting and close to the top eight.</p>
      <h3>Galatasaray vs Aston Villa</h3>
      <p>Villa are sixth but lost 3–0 at Barcelona last time. Galatasaray are 18th with 6 points and are playing at home, where they beat Stuttgart 2–0 on Matchday 4.</p>

      <h2>Our Read</h2>
      <p>After Matchday 5, three games remain. A team in the top eight with 12 points will be in a strong position, and a team still on 9 will be at real risk of falling into the play-offs. That is why Brugge vs Liverpool matters so much: there are no other points on offer between direct rivals in the 9-point group this week. The other clubs on 9 mostly play teams lower in the table, such as Como against AEK Athens and Real Betis at bottom club Slovan Bratislava, so anyone who slips will lose ground quickly. Bayern Munich, on 8 points, travel to Lille, who have only 1. A win there would take Bayern to 11 points.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>When is Champions League Matchday 5?</h3>
      <p>Tuesday 24 and Wednesday 25 November 2026. Most games start at 20:00 UTC, with two early games each night at 17:45 UTC.</p>
      <h3>How many teams qualify directly for the round of 16?</h3>
      <p>Eight. Teams in 9th to 24th go into a knockout play-off, and 25th to 36th are eliminated.</p>
      <h3>Who is top of the Champions League table?</h3>
      <p>Paris Saint-Germain and Real Madrid, both on 12 points from four wins. PSG are ahead on goal difference.</p>
      <h3>When does the league phase end?</h3>
      <p>On Wednesday 27 January 2027, after Matchday 8. Matchday 6 is on 8 and 9 December.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Matchday 5 is on 24 and 25 November, with 18 games.</li>
        <li>PSG and Real Madrid lead on 12 points; nine teams are level on 9 points.</li>
        <li>Club Brugge vs Liverpool is a direct meeting of the 8th and 9th placed teams.</li>
        <li>Only the top eight go straight to the round of 16.</li>
      </ul>
      <p><em>Fixtures, the table and the rules are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'lol-worlds-2026-final-blg-champions',
    slug: 'bilibili-gaming-win-worlds-2026-how-blg-beat-gen-g-3-1-in-brooklyn',
    sources: [
      {
        publisher: 'Wikipedia',
        title: '2026 League of Legends World Championship final',
        url: 'https://en.wikipedia.org/wiki/2026_League_of_Legends_World_Championship_final',
        note: 'Score, venue, Finals MVP, route to the final and records',
      },
      {
        publisher: 'KeenGamer',
        title: 'Bilibili Gaming Beat Gen.G 3-1 to Win Worlds 2026',
        url: 'https://www.keengamer.com/articles/features/reportages/bilibili-gaming-beat-gen-g-3-1-to-win-worlds-2026/',
        note: 'Game-by-game detail, rosters, prize money and the T1 series streak',
      },
      {
        publisher: 'GGRecon',
        title: 'BLG knock out T1 at Worlds 2026, face Gen.G on November 14',
        url: 'https://www.ggrecon.com/articles/blg-beat-t1-worlds-2026-final-geng/',
        note: 'Semi-final result against T1',
      },
      {
        publisher: 'GosuGamers',
        title: 'Gen.G sweep IG to become first team to advance to the Worlds 2026 grand finals',
        url: 'https://www.gosugamers.net/lol/news/79482-gen-g-sweep-ig-to-become-first-team-to-advance-to-the-worlds-2026-grand-finals',
        note: 'Semi-final result against Invictus Gaming',
      },
    ],
    title: 'Bilibili Gaming Win Worlds 2026: How BLG Beat Gen.G 3–1 in Brooklyn',
    category: 'esports',
    categoryLabel: 'League of Legends',
    authorId: 'elvis',
    publishedAt: '2026-11-19T06:00:00Z',
    tags: ['Esports', 'League of Legends', 'Worlds 2026', 'Bilibili Gaming', 'Gen.G', 'T1', 'Knight'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Barclays_Center_2024.jpg/1280px-Barclays_Center_2024.jpg',
    imageAlt: 'The Barclays Center arena in Brooklyn, New York',
    imageCredit: 'Photo: CityLimitsJunction / CC0 via Wikimedia Commons',
    summary:
      'Bilibili Gaming are world champions for the first time. They lost the opening game of the final, then won three in a row against Gen.G, ending four straight years of Korean titles.',
    body: `
      <p>Bilibili Gaming are the 2026 League of Legends world champions. On 14 November at the Barclays Center in Brooklyn, the LPL side beat Gen.G 3–1 to win the first World Championship in the organisation's history. It is the first title for a Chinese team since EDward Gaming in 2021, and it ends a run of four straight LCK champions from 2022 to 2025.</p>

      <h2>The Final, Game by Game</h2>
      <p>The final was best-of-five and played under Fearless Draft, which stops either team picking a champion it has already used in the series.</p>
      <ul>
        <li><strong>Game 1, Gen.G win (38:59):</strong> Gen.G won comfortably, 19 kills to 4, and BLG were a game down.</li>
        <li><strong>Game 2, BLG win (53:16):</strong> This was the longest game of the tournament and the turning point of the series. BLG won it 19–14 with Knight on Cassiopeia.</li>
        <li><strong>Game 3, BLG win (37:39):</strong> Knight played Viktor, and BLG won it 20–8.</li>
        <li><strong>Game 4, BLG win (42:58):</strong> On Twisted Fate, Knight helped BLG to a 21–11 kill lead before they took Gen.G's Nexus to finish the series.</li>
      </ul>

      <h2>Knight Is Finals MVP</h2>
      <p>Mid laner Zhuo "Knight" Ding was named Finals MVP for his three wins on Cassiopeia, Viktor and Twisted Fate. It is his first Worlds title. He is also only the third player to have been Finals MVP at both Worlds and the Mid-Season Invitational, after Faker and Zeus. For bot laner Park "Viper" Do-hyeon it is a second world title, following his win with EDward Gaming in 2021.</p>
      <p>The winning roster was Bin (top), Xun (jungle), Knight (mid), Viper (bot) and ON (support). BLG take $1,000,000 from the $5,000,000 prize pool, and Gen.G receive $800,000.</p>

      <h2>Through Four LCK Teams</h2>
      <p>BLG's route to the trophy went through all four Korean teams at the tournament:</p>
      <ul>
        <li><strong>Swiss stage:</strong> beat MSI champions Hanwha Life Esports 2–0 in a final-round decider</li>
        <li><strong>Quarter-final, 5 November:</strong> beat Dplus KIA 3–0</li>
        <li><strong>Semi-final, 8 November:</strong> beat T1 3–1</li>
        <li><strong>Final, 14 November:</strong> beat Gen.G 3–1</li>
      </ul>
      <p>The semi-final win over T1 was historic. It was the first time T1 had lost a best-of-five knockout series to an LPL team at Worlds, ending a streak of 13 straight series wins over Chinese opposition that began with the 2013 final. It also ended T1's bid for a fourth title in a row. In the other semi-final, on 7 November, Gen.G swept Invictus Gaming 3–0.</p>

      <h2>Our Read</h2>
      <p>When we previewed the semi-finals, Gen.G looked like the team to beat, and they went on to sweep both of their knockout series without dropping a game. That made the first game of the final look like a continuation of their form. The tournament turned in Game 2. BLG had to win a 53-minute game to stay alive, and from then on they were the better team. Fearless Draft rewards depth of champion pool, and Knight winning on three very different mid laners in three games is a good illustration of why. For Gen.G, it is a first final under their current name and their first since 2017, but they will see it as a missed chance.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who won Worlds 2026?</h3>
      <p>Bilibili Gaming, who beat Gen.G 3–1 in the final on 14 November 2026 at the Barclays Center in Brooklyn, New York.</p>
      <h3>Who was the Worlds 2026 Finals MVP?</h3>
      <p>BLG's mid laner Knight, for his games on Cassiopeia, Viktor and Twisted Fate.</p>
      <h3>Is this BLG's first world title?</h3>
      <p>Yes. It is the organisation's first World Championship and the first for an LPL team since 2021.</p>
      <h3>How did T1 go out of Worlds 2026?</h3>
      <p>T1 lost 3–1 to Bilibili Gaming in the semi-finals on 8 November.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Bilibili Gaming beat Gen.G 3–1 to win their first World Championship.</li>
        <li>BLG lost Game 1, then won the next three, including a 53-minute Game 2.</li>
        <li>Knight was Finals MVP; Viper won his second world title.</li>
        <li>BLG beat all four LCK teams on the way, ending four straight years of Korean champions.</li>
        <li>Their semi-final win was the first time T1 had lost a Worlds knockout series to an LPL team.</li>
      </ul>
      <p><em>Results, rosters and prize money are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'f1-2026-sao-paulo-result',
    slug: 'sao-paulo-gp-2026-norris-wins-in-the-wet-as-mercedes-clinch-the-constructors-title',
    sources: [
      {
        publisher: 'Wikipedia',
        title: '2026 São Paulo Grand Prix',
        url: 'https://en.wikipedia.org/wiki/2026_S%C3%A3o_Paulo_Grand_Prix',
        note: 'Qualifying, grid, classification and penalties',
      },
      {
        publisher: 'Sky Sports',
        title: 'Sao Paulo GP: Lando Norris wins wet race for McLaren as Mercedes seal 2026 F1 Constructors’ Championship in Brazil',
        url: 'https://www.skysports.com/f1/news/13609694/sao-paulo-gp-lando-norris-wins-wet-race-for-mclaren-as-mercedes-seal-2026-f1-constructors-championship-in-brazil',
        note: 'Race report and Mercedes’ ninth title',
      },
      {
        publisher: 'RacingNews365',
        title: '2026 F1 standings after Sao Paulo Grand Prix',
        url: 'https://racingnews365.com/2026-f1-championship-standings-after-sao-paulo-grand-prix',
        note: 'Drivers’ and constructors’ standings after the race',
      },
      {
        publisher: 'Wikipedia',
        title: '2026 Las Vegas Grand Prix',
        url: 'https://en.wikipedia.org/wiki/2026_Las_Vegas_Grand_Prix',
        note: 'Date, start time and circuit for the next round',
      },
    ],
    title: 'São Paulo GP 2026: Norris Wins in the Wet as Mercedes Clinch the Constructors’ Title',
    category: 'sports',
    categoryLabel: 'Formula 1',
    authorId: 'elvis',
    publishedAt: '2026-11-19T06:15:00Z',
    tags: ['Formula 1', 'São Paulo Grand Prix', 'Lando Norris', 'Mercedes', 'Max Verstappen', 'Las Vegas Grand Prix'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Lando_Norris_2025_Italian_Grand_Prix_qualifying.jpg/1280px-Lando_Norris_2025_Italian_Grand_Prix_qualifying.jpg',
    imageAlt: 'Lando Norris in his McLaren during qualifying',
    imageCredit: 'Photo: Eustace Bagge / CC BY 4.0 via Wikimedia Commons',
    summary:
      'Lando Norris won a rain-hit race at Interlagos from pole, Max Verstappen drove from 21st to second, and Mercedes sealed their first constructors’ title since 2021. What it means before Las Vegas.',
    body: `
      <p>The rain we mentioned in our preview did arrive at Interlagos. Lando Norris won the São Paulo Grand Prix from pole for McLaren, 14.602 seconds ahead of Max Verstappen, who started 21st. Mercedes did not reach the podium, but fourth and fifth places for George Russell and Kimi Antonelli were enough to win the constructors' championship with three races to spare.</p>

      <h2>The Result</h2>
      <ol>
        <li>Lando Norris (McLaren)</li>
        <li>Max Verstappen (Red Bull), +14.602s</li>
        <li>Isack Hadjar (Red Bull), +24.485s</li>
        <li>George Russell (Mercedes)</li>
        <li>Kimi Antonelli (Mercedes)</li>
        <li>Oscar Piastri (McLaren)</li>
        <li>Liam Lawson (Racing Bulls)</li>
        <li>Charles Leclerc (Ferrari), after a five-second penalty</li>
        <li>Lewis Hamilton (Ferrari), one lap down</li>
        <li>Nico Hülkenberg (Audi), one lap down</li>
      </ol>

      <h2>How the Race Unfolded</h2>
      <p>The race started on intermediate tyres. Norris made a poor start from pole and fell to third on the first lap, with Antonelli taking the lead. As the track dried, Hamilton was the first driver to switch to slick tyres, at the end of lap 14. Norris stopped on lap 16 and Antonelli a lap later, and Norris came out just ahead. From there he controlled the race, including the late switch back to intermediates when rain returned in the closing laps.</p>
      <p>Antonelli's afternoon fell apart. He struggled to keep temperature in his tyres, spun at Turn 1 and was passed by both Red Bulls. Verstappen was tenth by lap 3 and kept climbing. He was helped by Russell spinning in the pit lane, and Red Bull told Hadjar to let him through on lap 38.</p>
      <p>Verstappen and Hamilton both started at the back because of grid penalties for exceeding their engine part allowance. Hamilton recovered from 20th to ninth. On lap 70 of 71, Leclerc and Lawson made contact. Leclerc got a five-second penalty, which dropped him behind Lawson.</p>

      <h2>Mercedes Are Champions</h2>
      <p>Mercedes needed to outscore Ferrari by three points to clinch the title, and they outscored them by 16. They now lead Ferrari 652 to 510, a 142-point gap with only 129 points left. It is Mercedes' ninth constructors' title and their first since the run of eight in a row from 2014 to 2021, which puts them level with Williams on the all-time list. With Antonelli already drivers' champion, Mercedes have both titles for the first time since 2020.</p>

      <h2>The Standings</h2>
      <p>Drivers' championship, top six:</p>
      <ol>
        <li>Kimi Antonelli (Mercedes), 390, champion</li>
        <li>Max Verstappen (Red Bull), 279</li>
        <li>George Russell (Mercedes), 262</li>
        <li>Lewis Hamilton (Ferrari), 261</li>
        <li>Charles Leclerc (Ferrari), 249</li>
        <li>Lando Norris (McLaren), 246</li>
      </ol>
      <p>Constructors' championship, top four: Mercedes 652, Ferrari 510, Red Bull 415, McLaren 398.</p>

      <h2>Next: Las Vegas</h2>
      <p>The Las Vegas Grand Prix is on Saturday 21 November, starting at 20:00 local time (04:00 UTC on Sunday 22 November). It is 50 laps of the 6.201 km street circuit. After that, only Qatar (29 November) and Abu Dhabi (6 December) remain.</p>

      <h2>Our Read</h2>
      <p>Before Brazil, the fight for second place in the championship was the closest in the standings. Verstappen has now opened up a gap. His lead over Russell is 17 points, with Hamilton one point further back, and he gained that ground from 21st on the grid in a wet race. That is the kind of drive that decides close fights. With 75 points available in the last three races, second place is not settled, but Verstappen is clearly in the strongest position. For Norris, a win from pole is a reminder that McLaren can still win races in a season that has belonged to Mercedes.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who won the 2026 São Paulo Grand Prix?</h3>
      <p>Lando Norris of McLaren, from pole, ahead of Max Verstappen and Isack Hadjar.</p>
      <h3>Have Mercedes won the 2026 constructors' championship?</h3>
      <p>Yes. They clinched it in Brazil and lead Ferrari by 142 points, with 129 left.</p>
      <h3>When is the 2026 Las Vegas Grand Prix?</h3>
      <p>Saturday 21 November 2026 at 20:00 local time, which is 04:00 UTC on Sunday 22 November.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Norris won a wet São Paulo Grand Prix from pole by 14.602 seconds.</li>
        <li>Verstappen finished second from 21st on the grid and leads the fight for second by 17 points.</li>
        <li>Mercedes won their ninth constructors' title, their first since 2021.</li>
        <li>Three rounds remain: Las Vegas, Qatar and Abu Dhabi.</li>
      </ul>
      <p><em>Results, standings and schedule are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'f1-2026-sao-paulo-preview',
    slug: 'sao-paulo-grand-prix-2026-preview-the-fight-for-second-and-mercedes-title-chance',
    sources: [
      {
        publisher: 'Wikipedia',
        title: '2026 São Paulo Grand Prix',
        url: 'https://en.wikipedia.org/wiki/2026_S%C3%A3o_Paulo_Grand_Prix',
        note: 'Round, circuit, race distance, standings and constructors’ permutations',
      },
      {
        publisher: 'Crash.net',
        title: 'What time is the next F1 race? Brazil GP dates and full schedule',
        url: 'https://www.crash.net/f1/news/1109311/1/what-time-next-f1-race-brazil-gp-dates-and-full-schedule',
        note: 'Session times and early weather forecast',
      },
      {
        publisher: 'McLaren',
        title: 'Preview: The 2026 São Paulo Grand Prix',
        url: 'https://www.mclaren.com/racing/formula-1/2026/sao-paulo-grand-prix/preview/',
        note: 'Weekend schedule',
      },
      {
        publisher: 'RacingNews365',
        title: '2026 F1 championship standings after the Mexico City Grand Prix',
        url: 'https://racingnews365.com/2026-f1-championship-standings-after-the-mexico-city-grand-prix',
        note: 'Drivers’ standings after round 19',
      },
    ],
    title: 'São Paulo Grand Prix 2026 Preview: The Fight for Second and Mercedes’ Title Chance',
    category: 'sports',
    categoryLabel: 'Formula 1',
    authorId: 'elvis',
    publishedAt: '2026-11-05T08:00:00Z',
    tags: ['Formula 1', 'São Paulo Grand Prix', 'Interlagos', 'Mercedes', 'Max Verstappen'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/2025_Singapore_GP_-_Mercedes_-_Kimi_Antonelli_-_FP2.jpg/1280px-2025_Singapore_GP_-_Mercedes_-_Kimi_Antonelli_-_FP2.jpg',
    imageAlt: 'A Mercedes Formula 1 car on track at night in Singapore',
    imageCredit: 'Photo: Liauzh / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'Kimi Antonelli is already champion, but Interlagos can still decide something: Mercedes can seal the constructors’ title, and four drivers are within 16 points of second place.',
    body: `
      <p>The drivers' title was settled in Mexico, where Kimi Antonelli became the youngest champion in Formula 1 history. That does not make this weekend's São Paulo Grand Prix a formality. Mercedes can clinch the constructors' championship at Interlagos, and the fight for second place in the drivers' standings is the tightest it has been all year.</p>

      <h2>The Weekend at a Glance</h2>
      <ul>
        <li><strong>Round:</strong> 20 of 23</li>
        <li><strong>Circuit:</strong> Autódromo José Carlos Pace (Interlagos), 4.309 km</li>
        <li><strong>Race:</strong> Sunday 8 November, 71 laps, 17:00 UTC (14:00 local time)</li>
        <li><strong>Qualifying:</strong> Saturday 7 November, 18:00 UTC</li>
        <li><strong>Format:</strong> a standard weekend with three practice sessions and no sprint</li>
      </ul>
      <p>The early forecast is changeable. Crash.net reports a dry Friday, possible thundery showers on Saturday and drizzle for Sunday's race. Rain at Interlagos has a habit of turning the order upside down.</p>

      <h2>Mercedes Can Win the Constructors' Title</h2>
      <p>Mercedes lead Ferrari by 126 points, 630 to 504. Four rounds remain, and none of them is a sprint, so the most a team can score is 43 points per race, from a one-two finish. That leaves 172 points on the table.</p>
      <p>After Brazil, only 129 will be left. Mercedes can therefore wrap up their first constructors' title since 2021 by outscoring Ferrari by at least three points on Sunday. Anything less and the fight moves on to Las Vegas.</p>

      <h2>The Fight for Second</h2>
      <p>Behind Antonelli on 380, four drivers are separated by just 16 points:</p>
      <ul>
        <li><strong>Max Verstappen (Red Bull)</strong>: 261</li>
        <li><strong>Lewis Hamilton (Ferrari)</strong>: 259</li>
        <li><strong>George Russell (Mercedes)</strong>: 250</li>
        <li><strong>Charles Leclerc (Ferrari)</strong>: 245</li>
      </ul>
      <p>Verstappen jumped from fourth to second by winning in Mexico. Hamilton was only 0.8 seconds behind him at the flag, after taking his first pole position for Ferrari. A single race win is worth 25 points, so any of these four could be second by Sunday evening.</p>

      <h2>Our Read</h2>
      <p>Second place in the championship does not come with a trophy, but it matters to the drivers involved. For Verstappen it would be a strong finish to a season in which Red Bull sit only third in the constructors' standings. For Hamilton it would be his first top-two finish since 2021, and his pole and podium in Mexico suggest Ferrari are closing in late in the year. For Mercedes, the target is simpler: three points more than Ferrari, and the double is done. If it rains on Sunday, as forecast, none of this is predictable.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>When is the 2026 São Paulo Grand Prix?</h3>
      <p>Sunday 8 November 2026, starting at 17:00 UTC (14:00 in São Paulo).</p>
      <h3>Is there a sprint race in Brazil this year?</h3>
      <p>No. It is a standard weekend with three practice sessions, qualifying and the Grand Prix.</p>
      <h3>Can Mercedes win the constructors' title in Brazil?</h3>
      <p>Yes, if they outscore Ferrari by at least three points.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>The São Paulo Grand Prix is round 20 of 23, with the race on 8 November.</li>
        <li>Mercedes lead Ferrari by 126 points and can clinch the constructors' title at Interlagos.</li>
        <li>Verstappen, Hamilton, Russell and Leclerc are within 16 points in the fight for second.</li>
        <li>Rain is forecast for race day.</li>
      </ul>
      <p><em>Schedule, standings and permutations are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'lol-worlds-2026-semifinals-set',
    slug: 'worlds-2026-semi-finals-set-gen-g-vs-invictus-gaming-and-t1-vs-bilibili-gaming',
    sources: [
      {
        publisher: 'GosuGamers',
        title: 'Invictus Gaming defeat Top Esports to become the first semifinalists at Worlds 2026',
        url: 'https://www.gosugamers.net/lol/news/79470-invictus-gaming-defeat-top-esports-to-become-the-first-semifinalists-at-worlds-2026',
        note: 'First quarter-final and the 369 stand-in',
      },
      {
        publisher: 'esports.net',
        title: 'Invictus Gaming beat Top Esports 3-1 to reach first Worlds semifinal since 2019',
        url: 'https://www.esports.net/news/gaming/invictus-gaming-beat-top-esports-3-1-to-reach-first-worlds-semifinal-since-2019/',
        note: 'Quarter-final score and the ZUIAN visa absence',
      },
      {
        publisher: 'GosuGamers',
        title: 'Gen.G sweep LYON out of Worlds 2026 to advance to the semifinals',
        url: 'https://www.gosugamers.net/lol/news/79472-gen-g-sweep-lyon-out-of-worlds-2026-to-advance-to-the-semifinals',
        note: 'Second quarter-final',
      },
      {
        publisher: 'Inven Global',
        title: 'Gen.G shuts out LYON 3-0 to face IG in semifinals',
        url: 'https://www.invenglobal.com/articles/28159/geng-shuts-out-lyon-3-0-to-face-ig-in-semifinals',
        note: 'Score, venue and Game 3 detail',
      },
      {
        publisher: 'GosuGamers',
        title: 'Bilibili Gaming sweep Dplus KIA to advance to Worlds 2026 semifinals',
        url: 'https://www.gosugamers.net/lol/news/79476-bilibili-gaming-sweep-dplus-kia-to-advance-to-worlds-2026-semifinals',
        note: 'Third quarter-final',
      },
      {
        publisher: 'GameDaily',
        title: 'Worlds 2026: Bilibili Gaming Sweep Dplus Kia, Advance to Semifinals',
        url: 'https://gamedaily.com/games/lol-worlds-2026-quarterfinals-blg-vs-dk',
        note: 'Third quarter-final',
      },
      {
        publisher: 'GosuGamers',
        title: 'T1 defeat Karmine Corp to advance to Worlds 2026 semifinals',
        url: 'https://www.gosugamers.net/lol/news/79481-t1-defeat-karmine-corp-to-advance-to-worlds-2026-semifinals',
        note: 'Fourth quarter-final and the T1–BLG semi-final',
      },
      {
        publisher: 'Inven Global',
        title: 'DK vs. BLG Matchup and More: Quarterfinal Draw Results',
        url: 'https://www.invenglobal.com/articles/27983/dk-vs-blg-matchup-and-more-quarterfinal-draw-results',
        note: 'Bracket, semi-final dates and final date',
      },
      {
        publisher: 'Wikipedia',
        title: '2026 League of Legends World Championship',
        url: 'https://en.wikipedia.org/wiki/2026_League_of_Legends_World_Championship',
        note: 'Venues, schedule and prize pool',
      },
    ],
    title: 'Worlds 2026 Semi-Finals Set: Gen.G vs Invictus Gaming and T1 vs Bilibili Gaming',
    category: 'esports',
    categoryLabel: 'League of Legends',
    authorId: 'elvis',
    publishedAt: '2026-11-07T06:00:00Z',
    tags: ['Esports', 'League of Legends', 'Worlds 2026', 'T1', 'Gen.G', 'Bilibili Gaming', 'Invictus Gaming'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Summoner%27s_Cup_at_the_2015_League_of_Legends_World_Championship_group_stage_%28124786835%29.jpg/1280px-Summoner%27s_Cup_at_the_2015_League_of_Legends_World_Championship_group_stage_%28124786835%29.jpg',
    imageAlt: 'The Summoner’s Cup, the League of Legends World Championship trophy',
    imageCredit: 'Photo: Bruce Liu / CC BY-SA 3.0 via Wikimedia Commons',
    summary:
      'Two sweeps, one upset and a champion still standing: Gen.G and Bilibili Gaming both won 3–0, Invictus Gaming beat Top Esports, and T1 got past Karmine Corp. All four quarter-finals and what comes next.',
    body: `
      <p>The four quarter-finals of the 2026 League of Legends World Championship are done, and the last four is two Korean teams against two Chinese teams. Gen.G play Invictus Gaming, and defending champions T1 play Bilibili Gaming. Europe's last two teams, LYON and Karmine Corp, are both out.</p>

      <h2>The Quarter-Final Results</h2>
      <p>All four series were best-of-five, played at the Credit Union of Texas Event Center in Allen, Texas. Dates are local time in Texas; in Korea each match fell on the following day.</p>
      <ul>
        <li><strong>3 November</strong>: Invictus Gaming 3–1 Top Esports</li>
        <li><strong>4 November</strong>: Gen.G 3–0 LYON</li>
        <li><strong>5 November</strong>: Bilibili Gaming 3–0 Dplus KIA</li>
        <li><strong>6 November</strong>: T1 beat Karmine Corp</li>
      </ul>

      <h2>Invictus Turn September Around</h2>
      <p>The opening quarter-final was a rematch of September's LPL regional final, which Top Esports had won 3–1. This time Invictus won by the same score in a four-game series and reached the semi-finals for the first time since 2019. Top Esports played the whole tournament with Bai "369" Jia-Hao standing in for their top laner ZUIAN, who could not travel because of visa problems.</p>

      <h2>Gen.G Shut Out LYON</h2>
      <p>Gen.G, one of only two teams to go 3–0 in the Swiss stage, did not drop a game against LYON. LYON were Europe's best hope of a semi-finalist, but the LCK side were in control throughout the series.</p>

      <h2>Bilibili Sweep the Other 3–0 Team</h2>
      <p>The quarter-final draw paired the Swiss stage's 3–0 teams against teams that had come through at 3–2. That gave Dplus KIA, the other perfect Swiss-stage side, a meeting with Bilibili Gaming. BLG swept them 3–0, so both of the Swiss stage's unbeaten teams met different fates: Gen.G went through, and DK went home.</p>

      <h2>T1 Still Standing</h2>
      <p>T1, the champions in each of the last three years, beat LEC side Karmine Corp in the last quarter-final and are the fourth team into the semi-finals. Their run towards a fourth title in a row continues against Bilibili Gaming.</p>

      <h2>What Comes Next</h2>
      <ul>
        <li><strong>Semi-finals, 7 and 8 November (8 and 9 November in Korea)</strong>: Gen.G vs Invictus Gaming, and T1 vs Bilibili Gaming</li>
        <li><strong>Final, 14 November</strong>: Barclays Center, Brooklyn, New York, at 19:00 UTC (4:00 on 15 November in Korea)</li>
      </ul>

      <h2>Our Read</h2>
      <p>On form, Gen.G look like the team to beat. They went 3–0 in the Swiss stage and then swept their quarter-final. The T1–BLG semi-final is harder to call. BLG have just swept Dplus KIA, the other unbeaten team from the Swiss stage, while T1 were not among the 3–0 sides this year. Their experience in best-of-five series at Worlds, with three titles in a row, is the strongest argument for them. Invictus have the least to lose. Their run is already their best since 2019, and as the September regional final showed, results between these teams can turn quickly.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who is in the Worlds 2026 semi-finals?</h3>
      <p>Gen.G, Invictus Gaming, T1 and Bilibili Gaming. Gen.G play Invictus, and T1 play BLG.</p>
      <h3>When and where is the Worlds 2026 final?</h3>
      <p>Saturday 14 November 2026 at the Barclays Center in Brooklyn, New York, starting at 19:00 UTC.</p>
      <h3>Is T1 still in Worlds 2026?</h3>
      <p>Yes. T1 beat Karmine Corp in the quarter-finals and face Bilibili Gaming in the semi-finals.</p>
      <h3>Which teams were knocked out in the quarter-finals?</h3>
      <p>Top Esports, LYON, Dplus KIA and Karmine Corp.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Gen.G (3–0 against LYON) and Bilibili Gaming (3–0 against Dplus KIA) both won without dropping a game.</li>
        <li>Invictus Gaming beat Top Esports 3–1 to reach their first semi-final since 2019.</li>
        <li>Defending champions T1 beat Karmine Corp and play Bilibili Gaming next.</li>
        <li>No team from outside Korea and China reached the last four.</li>
        <li>The final is on 14 November at the Barclays Center in Brooklyn.</li>
      </ul>
      <p><em>Results and schedule are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'ucl-2026-27-md4-roundup',
    slug: 'champions-league-matchday-4-lens-1-9-como-liverpool-beaten-in-istanbul-every-result',
    sources: [
      {
        publisher: 'UEFA',
        title: '2026/27 Champions League: All the league phase fixtures and results',
        url: 'https://www.uefa.com/uefachampionsleague/news/02a8-2174c9e9019d-f909a77bd77a-1000--2026-27-champions-league-all-the-league-phase-fixtures-a/',
        note: 'Matchday 4 results and the Matchday 5 and 6 dates',
      },
      {
        publisher: 'UEFA',
        title: 'Champions League league phase fixtures and results by team',
        url: 'https://www.uefa.com/uefachampionsleague/news/02a8-2176fa83582b-d99f0b27f405-1000--champions-league-league-phase-fixtures-and-results-by-team/',
        note: 'Matchday 4 results by club',
      },
      {
        publisher: 'ESPN',
        title: 'UEFA Champions League Schedule',
        url: 'https://www.espn.com/soccer/schedule/_/league/uefa.champions',
        note: 'Wednesday 4 November results',
      },
      {
        publisher: 'Paris Fans',
        title: 'Champions League - Matchday 4 results and standings',
        url: 'https://en.parisfans.fr/champions-league-matchday-4-results-and-standings-2.html',
        note: 'Results from both nights',
      },
      {
        publisher: '112.ua',
        title: 'UEFA Champions League 2026/27: Fenerbahçe beats Liverpool, Real wins in Athens',
        url: 'https://112.ua/en/liga-cempioniv-uefa-202627-rezultati-4-go-turu-matciv-4-listopada-2026-roku-195982',
        note: 'Fenerbahçe v Liverpool and AEK v Real Madrid',
      },
    ],
    title: 'Champions League Matchday 4: Lens 1–9 Como, Liverpool Beaten in Istanbul and Every Result',
    category: 'football',
    categoryLabel: 'Champions League',
    authorId: 'elvis',
    publishedAt: '2026-11-07T06:15:00Z',
    tags: ['Football', 'Champions League', 'Como', 'Liverpool', 'Manchester City', 'Arsenal', 'Real Madrid'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/%C5%9E%C3%BCkr%C3%BC_Saraco%C4%9Flu_Stadium.jpg/1280px-%C5%9E%C3%BCkr%C3%BC_Saraco%C4%9Flu_Stadium.jpg',
    imageAlt: 'Fenerbahçe’s Şükrü Saracoğlu Stadium in Istanbul',
    imageCredit: 'Photo: Yigitylnz / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'Como scored nine in France, Fenerbahçe beat Liverpool 3–2 and Manchester City, Arsenal and Real Madrid all won away. The full Matchday 4 results, what they mean and when the league phase resumes.',
    body: `
      <p>Matchday 4 of the 2026/27 Champions League produced 18 games over two nights, 3 and 4 November. Tuesday belonged to Paris Saint-Germain, who were 4–0 up at Villarreal after 17 minutes, a record we covered separately. Wednesday brought the biggest scoreline of the season so far: Lens 1–9 Como.</p>

      <h2>Nine Goals for Como</h2>
      <p>Como won 9–1 away at Lens on Wednesday night. It is the only result of the round in which a team scored more than six, and the eight-goal margin was the widest of the week, ahead even of PSG's 6–0 in Villarreal.</p>

      <h2>Liverpool Lose in Istanbul</h2>
      <p>Fenerbahçe beat Liverpool 3–2 in Istanbul. Liverpool scored twice away from home and still went back with nothing, the only English club to lose on Wednesday.</p>

      <h2>Away Wins for City, Arsenal and Real Madrid</h2>
      <p>Manchester City won 3–2 at RB Leipzig. It was a welcome result for Enzo Maresca's side, who came into the game after two defeats in a row. Arsenal won 2–1 at Slavia Prague, and Real Madrid won 3–2 at AEK Athens. All three won by a single goal.</p>
      <p>On Tuesday, Manchester United beat Roma 3–2, but Aston Villa lost 3–0 at Barcelona. That made it three wins and two defeats for the five English clubs in action this week.</p>

      <h2>Wednesday 4 November: All Results</h2>
      <ul>
        <li>RB Leipzig 2–3 Manchester City</li>
        <li>Slavia Prague 1–2 Arsenal</li>
        <li>Fenerbahçe 3–2 Liverpool</li>
        <li>AEK Athens 2–3 Real Madrid</li>
        <li>Porto 4–1 Napoli</li>
        <li>Borussia Dortmund 2–1 Real Betis</li>
        <li>PSV 1–2 Club Brugge</li>
        <li>Lens 1–9 Como</li>
        <li>Viking 4–1 Sabah</li>
      </ul>

      <h2>Tuesday 3 November: All Results</h2>
      <ul>
        <li>Villarreal 0–6 Paris Saint-Germain</li>
        <li>Atlético Madrid 0–2 Bayern Munich</li>
        <li>Barcelona 3–0 Aston Villa</li>
        <li>Manchester United 3–2 Roma</li>
        <li>Feyenoord 0–3 Inter</li>
        <li>Galatasaray 2–0 Stuttgart</li>
        <li>Shakhtar Donetsk 0–1 Sporting CP</li>
        <li>Bodø/Glimt 0–0 Lille</li>
        <li>LASK 4–0 Slovan Bratislava</li>
      </ul>

      <h2>What Comes Next</h2>
      <p>The league phase now pauses for almost three weeks. Matchday 5 is on Tuesday 24 and Wednesday 25 November, and Matchday 6 on 8 and 9 December.</p>

      <h2>Our Read</h2>
      <p>The away results were the story of the week. Nine of the 18 games were won by the visiting side, including the two biggest wins of the round: Como in Lens and PSG at Villarreal. For Liverpool, a defeat in Istanbul is not fatal in a 36-team league phase, but conceding three away from home is the kind of result that can push a team out of the top eight and into the play-off round. City's win in Leipzig matters more for the mood around the club than for the table. After two straight defeats, winning a five-goal game away from home is exactly what Maresca needed.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>What was the score in Lens vs Como?</h3>
      <p>Lens 1–9 Como, on Wednesday 4 November 2026.</p>
      <h3>Who beat Liverpool in the Champions League?</h3>
      <p>Fenerbahçe, 3–2 in Istanbul on Matchday 4.</p>
      <h3>When is Champions League Matchday 5?</h3>
      <p>Tuesday 24 and Wednesday 25 November 2026.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Como won 9–1 at Lens, the biggest score of Matchday 4.</li>
        <li>Fenerbahçe beat Liverpool 3–2 in Istanbul.</li>
        <li>Manchester City, Arsenal and Real Madrid all won away by one goal.</li>
        <li>Nine of the 18 matches were away wins.</li>
        <li>Matchday 5 is on 24 and 25 November.</li>
      </ul>
      <p><em>Results and dates are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'ucl-2026-27-md4-psg-villarreal',
    slug: 'villarreal-0-6-psg-four-goals-in-17-minutes-sets-a-champions-league-record',
    sources: [
      {
        publisher: 'ESPN',
        title: 'PSG score UCL-record 4 goals in first 17 minutes at Villarreal',
        url: 'https://www.espn.com/soccer/story/_/id/50371706/psg-villarreal-champions-league-record-goals',
        note: 'The record, previous holder and PSG’s scoring run',
      },
      {
        publisher: 'ESPN',
        title: 'Villarreal 0-6 PSG (Nov 3, 2026) Game Analysis',
        url: 'https://www.espn.com/soccer/report/_/gameId/401915309',
        note: 'Match report and scorers',
      },
      {
        publisher: 'Sofascore',
        title: 'Villarreal 0-6 PSG: Champions League clinic in Spain',
        url: 'https://www.sofascore.com/news/villarreal-0-6-psg-champions-league-clinic-in-spain',
        note: 'Match statistics',
      },
      {
        publisher: 'Ahram Online',
        title: 'UEFA Champions League results & fixtures (League phase)',
        url: 'https://english.ahram.org.eg/NewsContent/6/55/581509/Sports/World/UEFA-Champions-League-results-amp;-fixtures-League.aspx',
        note: 'Tuesday’s Matchday 4 results',
      },
      {
        publisher: 'Paris Fans',
        title: 'Champions League - Tuesday’s results from Matchday 4',
        url: 'https://en.parisfans.fr/champions-league-tuesdays-results-from-matchday-4.html',
        note: 'Tuesday’s Matchday 4 results',
      },
    ],
    title: 'Villarreal 0–6 PSG: Four Goals in 17 Minutes Sets a Champions League Record',
    category: 'football',
    categoryLabel: 'Champions League',
    authorId: 'elvis',
    publishedAt: '2026-11-05T08:15:00Z',
    tags: ['Football', 'Champions League', 'PSG', 'Villarreal', 'Luis Enrique'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/El_Madrigal_Stadium_02.jpg/1280px-El_Madrigal_Stadium_02.jpg',
    imageAlt: 'Villarreal’s home stadium, the Estadio de la Cerámica, formerly El Madrigal',
    imageCredit: 'Photo: Raquel Guerra / CC BY 2.0 via Wikimedia Commons',
    summary:
      'Paris Saint-Germain were 4–0 up at Villarreal after 17 minutes, the fastest four goals in Champions League history, and a 17-year-old debutant scored the sixth. How it happened.',
    body: `
      <p>Paris Saint-Germain beat Villarreal 6–0 at the Estadio de la Cerámica on Tuesday 3 November, and the game was effectively over after 17 minutes. By then PSG were four goals up, the fastest any team has reached four goals in a Champions League match. According to ESPN, the previous record belonged to Real Madrid, who needed 20 minutes to score four against Dinamo Zagreb in 2011.</p>

      <h2>How the Goals Came</h2>
      <ul>
        <li><strong>9'</strong> João Neves, from a corner</li>
        <li><strong>12'</strong> Désiré Doué</li>
        <li><strong>13'</strong> Senny Mayulu</li>
        <li><strong>17'</strong> Fabián Ruiz</li>
        <li><strong>50'</strong> Fabián Ruiz, his second</li>
        <li><strong>78'</strong> David Boly, assisted by Neves</li>
      </ul>
      <p>Villarreal made the early damage worse themselves. ESPN reported that the first three goals all came from mistakes while playing out from the back or from losing the ball in their own half.</p>
      <p>The last goal was the most memorable for one player. David Boly, a 17-year-old defender, came off the bench for his Champions League debut and scored four minutes later.</p>

      <h2>The Numbers</h2>
      <ul>
        <li><strong>Possession:</strong> PSG 71%</li>
        <li><strong>Accurate passes:</strong> PSG 677, Villarreal 234</li>
        <li><strong>Shots:</strong> PSG 22 (12 on target), Villarreal 14 (2 on target)</li>
      </ul>

      <h2>Four Games, Four Wins</h2>
      <p>PSG have now won all four of their league-phase matches, and they have scored at least four goals in every one. ESPN says no team had done that in four consecutive Champions League games before. The run includes a 4–2 win at Manchester City in October and a 4–2 win over Barcelona in Paris.</p>

      <h2>Elsewhere on Tuesday</h2>
      <p>Bayern Munich won 2–0 away at Atlético Madrid, Barcelona beat Aston Villa 3–0, and Manchester United came through a five-goal game against Roma to win 3–2. Inter won 3–0 at Feyenoord. The rest of Matchday 4 is played on Wednesday 4 November, including Manchester City's trip to RB Leipzig and Arsenal's visit to Slavia Prague.</p>

      <h2>Our Read</h2>
      <p>Scoring four in 17 minutes says as much about Villarreal's approach as about PSG. Playing out from the back against a team that presses this well is a risk, and on Tuesday it was punished almost every time. Still, PSG's run is not a one-off. Scoring four or more against Manchester City and Barcelona as well as Villarreal suggests Luis Enrique's side are the form team in Europe. The bigger test comes in the knockout rounds, but in the league phase nobody has looked close to them.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>What record did PSG set against Villarreal?</h3>
      <p>They scored four goals in 17 minutes, the fastest any team has reached four goals in a Champions League match.</p>
      <h3>Who scored for PSG?</h3>
      <p>João Neves, Désiré Doué, Senny Mayulu, Fabián Ruiz (two) and David Boly.</p>
      <h3>Who is David Boly?</h3>
      <p>A 17-year-old PSG defender who scored on his Champions League debut, four minutes after coming on.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>PSG beat Villarreal 6–0 and were 4–0 up after 17 minutes, a Champions League record.</li>
        <li>Fabián Ruiz scored twice, and 17-year-old David Boly scored on his debut.</li>
        <li>PSG have won all four league-phase games, scoring at least four goals each time.</li>
        <li>The rest of Matchday 4 is played on Wednesday 4 November.</li>
      </ul>
      <p><em>Results and statistics are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'f1-2026-antonelli-champion-mexico',
    slug: 'kimi-antonelli-is-formula-1-world-champion-how-mexico-settled-the-2026-title',
    sources: [
      {
        publisher: 'Wikipedia',
        title: '2026 Mexico City Grand Prix',
        url: 'https://en.wikipedia.org/wiki/2026_Mexico_City_Grand_Prix',
        note: 'Race result, penalties, clinch scenario and standings',
      },
      {
        publisher: 'RaceFans',
        title: '2026 Mexican Grand Prix race result and championship points',
        url: 'https://www.racefans.net/2026/11/01/2026-mexican-grand-prix-race-result-and-championship-points/',
        note: 'Classification and points, 1 November 2026',
      },
      {
        publisher: 'RacingNews365',
        title: '2026 F1 championship standings after the Mexico City Grand Prix',
        url: 'https://racingnews365.com/2026-f1-championship-standings-after-the-mexico-city-grand-prix',
        note: 'Drivers’ standings after round 19',
      },
      {
        publisher: 'RacingNews365',
        title: 'Multiple late penalties readjust 2026 F1 championship standings after the Mexico City Grand Prix',
        url: 'https://racingnews365.com/adjusted-2026-f1-championship-standings-after-the-mexico-city-grand-prix-penalty',
        note: 'Post-race penalties for Piastri and both Alpines',
      },
    ],
    title: 'Kimi Antonelli Is Formula 1 World Champion: How Mexico Settled the 2026 Title',
    category: 'sports',
    categoryLabel: 'Formula 1',
    authorId: 'elvis',
    publishedAt: '2026-11-04T10:00:00Z',
    tags: ['Formula 1', 'Kimi Antonelli', 'Mercedes', 'Championship', 'Mexico City Grand Prix'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/2026_Chinese_GP_-_Mercedes_-_Kimi_Antonelli_-_Qualifying.jpg/1280px-2026_Chinese_GP_-_Mercedes_-_Kimi_Antonelli_-_Qualifying.jpg',
    imageAlt: 'Kimi Antonelli driving his Mercedes in qualifying at the 2026 Chinese Grand Prix',
    imageCredit: 'Photo: Liauzh / CC BY 4.0 via Wikimedia Commons',
    summary:
      'Third place behind Max Verstappen and Lewis Hamilton in Mexico City was enough. Antonelli, aged 20, is the youngest drivers’ champion in Formula 1 history, with four rounds still to run.',
    body: `
      <p>Kimi Antonelli is the 2026 Formula 1 world champion. The Mercedes driver finished third at the Mexico City Grand Prix on 1 November, behind Max Verstappen and Lewis Hamilton, and that sealed the title with four rounds still to go. He is 20 years old, which makes him the youngest drivers' champion in the sport's history. The record had belonged to Sebastian Vettel, who was 23 when he won his first title in 2010.</p>

      <h2>How the Title Was Decided</h2>
      <p>When we looked at the maths before Austin, Antonelli could not yet win the championship on his own results. By the time he arrived in Mexico, his lead over teammate George Russell had grown to 123 points. The condition was simple: if neither Russell nor Hamilton won the race, Antonelli was champion, wherever he finished.</p>
      <p>Hamilton came closest to stopping it. He took pole position, his first since the 2023 Hungarian Grand Prix and his first for Ferrari, and finished 0.799 seconds behind the winner. Verstappen won the race, Hamilton was second, and the title was settled. Antonelli made sure of the podium anyway, crossing the line four seconds behind Verstappen.</p>

      <h2>A Messy Race Behind the Podium</h2>
      <p>The rest of the race was untidy, and the stewards were busy:</p>
      <ul>
        <li><strong>Valtteri Bottas</strong> crashed into the barriers after a suspension failure, which brought out the safety car and then a red flag.</li>
        <li><strong>George Russell</strong> received a ten-second penalty for a collision with Isack Hadjar.</li>
        <li><strong>Charles Leclerc</strong> got five seconds for leaving the track and gaining an advantage at the first chicane. Both Hamilton and Verstappen complained that the penalty was too lenient.</li>
        <li><strong>Oscar Piastri</strong> crossed the line seventh but dropped out of the points after a post-race ten-second penalty for his collision with Arvid Lindblad, who retired.</li>
        <li><strong>Both Alpine drivers</strong>, Pierre Gasly and Franco Colapinto, were penalised after the race for not slowing under yellow flags.</li>
      </ul>
      <p>Those penalties reshuffled the lower points places. One driver gained: Ryō Hirakawa scored his first Formula 1 points on his debut.</p>

      <h2>The Standings After Round 19</h2>
      <ul>
        <li><strong>Kimi Antonelli (Mercedes)</strong>: 380, champion</li>
        <li><strong>Max Verstappen (Red Bull)</strong>: 261</li>
        <li><strong>Lewis Hamilton (Ferrari)</strong>: 259</li>
        <li><strong>George Russell (Mercedes)</strong>: 250</li>
        <li><strong>Charles Leclerc (Ferrari)</strong>: 245</li>
      </ul>
      <p>The win moved Verstappen from fourth to second, and the fight for second place behind Antonelli is now the closest contest left. Four drivers are separated by 16 points. In the constructors' championship Mercedes have 630 points, 126 ahead of Ferrari on 504, with Red Bull third on 382.</p>

      <h2>Our Read</h2>
      <p>Antonelli did not win the title in Mexico so much as confirm it. A lead of more than 100 points with six races left, which is where he stood after Singapore, comes from a season of consistency rather than a single result. The more interesting story now is behind him. Verstappen, Hamilton, Russell and Leclerc are close enough that second place could change hands at every remaining round. For Mercedes, the constructors' title is close but not yet confirmed.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>When did Kimi Antonelli win the 2026 F1 title?</h3>
      <p>At the Mexico City Grand Prix on 1 November 2026, the 19th of 23 rounds. He finished third.</p>
      <h3>Is Antonelli the youngest F1 champion?</h3>
      <p>Yes. He won the title aged 20, beating Sebastian Vettel's record from 2010.</p>
      <h3>Who won the 2026 Mexico City Grand Prix?</h3>
      <p>Max Verstappen won for Red Bull, ahead of Lewis Hamilton and Kimi Antonelli.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Antonelli clinched the 2026 drivers' title in Mexico City with four rounds left.</li>
        <li>At 20, he is the youngest world champion in Formula 1 history.</li>
        <li>Verstappen won the race from Hamilton, who started from pole.</li>
        <li>Only 16 points separate second-placed Verstappen from Leclerc in fifth.</li>
      </ul>
      <p><em>Results and standings are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'pl-2026-27-city-back-to-back-defeats',
    slug: 'after-the-record-two-defeats-in-a-row-for-maresca-s-manchester-city',
    sources: [
      {
        publisher: 'Sky Sports',
        title: 'Aston Villa vs Manchester City',
        url: 'https://skysports.com/football/aston-villa-vs-manchester-city/559515',
        note: 'Match page, Aston Villa 2–1 Manchester City, 24 October 2026',
      },
      {
        publisher: 'Irish Examiner',
        title: 'Nicolas Jackson scores twice as Aston Villa end Man City’s winning start',
        url: 'https://www.irishexaminer.com/sport/soccer/arid-41928587.html',
        note: 'Match report',
      },
      {
        publisher: 'Sky Sports',
        title: 'Man City vs Brighton report',
        url: 'https://www.skysports.com/football/man-city-vs-brighton/report/559531',
        note: 'Manchester City 0–1 Brighton, 31 October 2026',
      },
      {
        publisher: 'Sports Mole',
        title: 'Brighton haunt Man City as Arsenal receive Premier League Halloween treat',
        url: 'https://www.sportsmole.co.uk/football/man-city/result/brighton-haunt-man-city-as-arsenal-receive-premier-league-halloween-treat_608142.html',
        note: 'Scorer and minute of Brighton’s goal',
      },
      {
        publisher: 'Wikipedia',
        title: '2026–27 Premier League',
        url: 'https://en.wikipedia.org/wiki/2026%E2%80%9327_Premier_League',
        note: 'League table as of 2 November 2026',
      },
    ],
    title: 'After the Record: Two Defeats in a Row for Maresca’s Manchester City',
    category: 'football',
    categoryLabel: 'Premier League',
    authorId: 'elvis',
    publishedAt: '2026-11-04T10:15:00Z',
    tags: ['Football', 'Premier League', 'Manchester City', 'Enzo Maresca', 'Arsenal'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Etihad_Stadium.jpg/1280px-Etihad_Stadium.jpg',
    imageAlt: 'The Etihad Stadium, home of Manchester City',
    imageCredit: 'Photo: Cléria De Souza / CC BY 2.0 via Wikimedia Commons',
    summary:
      'Two weeks after Enzo Maresca set a Premier League record with seven straight wins, City have lost to Aston Villa and Brighton. Arsenal are top. What went wrong, and how much it matters.',
    body: `
      <p>Two weeks ago we wrote about Enzo Maresca becoming the first manager to win his first seven Premier League games in charge of a club. Since then Manchester City have lost twice: 2–1 at Aston Villa on 24 October, then 1–0 at home to Brighton on 31 October. It is the first time City have lost back-to-back league games under Maresca. Arsenal have taken over at the top.</p>

      <h2>Villa Park: Jackson Ends the Run</h2>
      <p>Nicolas Jackson scored both of Villa's goals. The first came inside six minutes, and the second around the hour mark, after Erling Haaland had headed City level early in the second half. Several reports described both goals as coming from City mistakes rather than from Villa opening them up. Unai Emery's side had not lost since 12 September.</p>
      <p>Between the two defeats, City beat AEK Athens 5–1 in the Champions League. The problems have been in the league.</p>

      <h2>The Etihad: Brighton Hold On</h2>
      <p>Against Brighton, Yasin Ayari scored in the 11th minute and City could not find an equaliser. They had 20 shots to Brighton's seven, and five on target to Brighton's three. Losing at home despite dominating the ball is unusual for City, but this was the result of failing to score, not of being outplayed.</p>

      <h2>The Table After Nine Games</h2>
      <ul>
        <li><strong>Arsenal</strong>: 24 points (W8 L1)</li>
        <li><strong>Manchester City</strong>: 21 (W7 L2)</li>
        <li><strong>Brighton</strong>: 19 (W6 D1 L2)</li>
        <li><strong>Chelsea</strong>: 16</li>
        <li><strong>Liverpool</strong>: 15</li>
        <li><strong>Brentford</strong>: 14</li>
      </ul>
      <p>City have outscored Arsenal, 20 goals to 14. Arsenal have conceded only five, half as many as City. Brighton, three points behind City, have the best goal difference in the top six at +17.</p>

      <h2>Our Read</h2>
      <p>Two defeats do not undo seven wins, and a three-point gap after nine games is small. The two results are worth separating, though. At Villa Park, City made mistakes and were punished, which is the kind of problem a coaching staff can fix. Against Brighton, they created plenty and scored nothing, which happens to every side over a season. What matters more is the pattern: City have now conceded ten league goals in nine games. Arsenal's defence has been far tighter, and over a season that difference tends to show. City's appeal against the ruling on financial breaches also remains unresolved, and we will report on it when it is decided.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who has beaten Manchester City in the Premier League this season?</h3>
      <p>Aston Villa (2–1 on 24 October) and Brighton (1–0 on 31 October).</p>
      <h3>Who is top of the Premier League?</h3>
      <p>Arsenal, with 24 points from nine games, three ahead of City.</p>
      <h3>Who scored Brighton's winner at the Etihad?</h3>
      <p>Yasin Ayari, in the 11th minute.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>City lost to Villa and Brighton after winning their first seven league games under Maresca.</li>
        <li>Nicolas Jackson scored twice at Villa Park; Yasin Ayari scored Brighton's winner.</li>
        <li>Arsenal lead the table by three points after nine games.</li>
        <li>City's attack is the best in the top two, but their defence has conceded twice as many as Arsenal's.</li>
      </ul>
      <p><em>Results and the table are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'f1-2026-antonelli-austin-title',
    slug: 'can-kimi-antonelli-win-the-f1-title-in-austin-the-maths-explained',
    sources: [
      {
        publisher: 'Sky Sports',
        title: 'Kimi Antonelli F1 title permutations: How Mercedes driver could clinch world championship at United States GP',
        url: 'https://www.skysports.com/f1/news/13597654/kimi-antonelli-f1-title-permutations-how-mercedes-driver-could-clinch-world-championship-at-united-states-gp',
        note: 'Clinch conditions and tie-break',
      },
      {
        publisher: 'Motorsport Week',
        title: 'F1 2026 - Drivers’ Championship after Singapore GP',
        url: 'https://www.motorsportweek.com/2026/10/13/f1-2026-drivers-championship-after-singapore-gp/',
        note: 'Full standings after round 17',
      },
      {
        publisher: 'Crash.net',
        title: 'Formula 1 Singapore Grand Prix: Full race results',
        url: 'https://www.crash.net/f1/results/1107465/1/formula-1-singapore-grand-prix-full-race-results',
        note: 'Singapore race result, 11 October 2026',
      },
      {
        publisher: 'Formula 1',
        title: 'Points permutations: When is the earliest Antonelli could win the World Championship?',
        url: 'https://www.formula1.com/en/latest/article/points-permutations-when-is-the-earliest-antonelli-could-win-the-world-championship.24UKT2fsQl4GmC5DMrmYUy',
        note: 'Official permutations',
      },
    ],
    title: 'Can Kimi Antonelli Win the F1 Title in Austin? The Maths Explained',
    category: 'sports',
    categoryLabel: 'Formula 1',
    authorId: 'elvis',
    publishedAt: '2026-10-18T08:00:00Z',
    tags: ['Formula 1', 'Kimi Antonelli', 'Mercedes', 'Championship'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Circuit_of_the_americas_cota_%2852781066233%29.jpg/1280px-Circuit_of_the_americas_cota_%2852781066233%29.jpg',
    imageAlt: 'The Circuit of the Americas in Austin, Texas',
    imageCredit: 'Photo: Zach Catanzareti Photo / CC BY 2.0 via Wikimedia Commons',
    summary:
      'Antonelli leads Mercedes teammate George Russell by 102 points with six races left. He can become champion at the United States Grand Prix on 25 October, but only if three things happen at once.',
    body: `
      <p>Kimi Antonelli goes to the United States Grand Prix in Austin on 25 October with his first world title within reach. The Mercedes driver leads the championship on 340 points, 102 clear of his teammate George Russell, with six rounds left. He can win the title in Texas, but it is not in his hands alone. Here is exactly what has to happen, and why.</p>

      <h2>The Standings After Singapore</h2>
      <p>The top six after round 17, the Singapore Grand Prix on 11 October:</p>
      <ul>
        <li><strong>Kimi Antonelli (Mercedes)</strong>: 340</li>
        <li><strong>George Russell (Mercedes)</strong>: 238</li>
        <li><strong>Lewis Hamilton (Ferrari)</strong>: 229</li>
        <li><strong>Max Verstappen (Red Bull)</strong>: 221</li>
        <li><strong>Charles Leclerc (Ferrari)</strong>: 215</li>
        <li><strong>Lando Norris (McLaren)</strong>: 201</li>
      </ul>
      <p>Singapore helped Antonelli more than it helped anyone chasing him. Max Verstappen won both the sprint and the Grand Prix, leading the race from pole. Charles Leclerc was second and Antonelli third. Russell started 19th after an engine penalty and recovered only to ninth, so Antonelli's lead over his nearest rival grew again.</p>

      <h2>How Many Points Are Left</h2>
      <p>Singapore was the last sprint weekend of 2026, so from here only Grands Prix award points. The winner gets 25. Six races remain:</p>
      <ul>
        <li>United States (Austin): 25 October</li>
        <li>Mexico City: 1 November</li>
        <li>São Paulo: 8 November</li>
        <li>Las Vegas: 21 November</li>
        <li>Qatar: 29 November</li>
        <li>Abu Dhabi: 6 December</li>
      </ul>
      <p>That is 150 points available before Austin. After Austin, 125 will remain. To be champion when he leaves Texas, Antonelli needs a lead that no rival can close in the last five races.</p>

      <h2>The Three Conditions</h2>
      <p>According to Sky Sports' permutations, Antonelli is champion in Austin if all of these happen:</p>
      <ol>
        <li><strong>Antonelli wins the race.</strong> Anything less and the fight goes on to Mexico.</li>
        <li><strong>Russell finishes ninth or lower.</strong></li>
        <li><strong>Hamilton finishes fifth or lower.</strong></li>
      </ol>
      <p>If Antonelli wins, Verstappen, Leclerc and Norris are out of contention wherever they finish.</p>

      <h2>Why Those Exact Positions?</h2>
      <p>The conditions come straight from the arithmetic, and working them through shows how close some of them are.</p>
      <p><strong>Russell.</strong> If Antonelli wins and Russell finishes ninth, Russell scores 2 points. Antonelli's lead becomes 102 + 25 − 2 = 125, exactly the number of points left. Russell could then only draw level by winning all five remaining races. A tie is decided by the number of wins. Sky Sports reports that Russell has three wins this season, so he could reach eight at most. Antonelli would have just taken his ninth, so he would win the tie-break. That is why ninth is enough for the title, even though it leaves the gap at exactly 125. If Russell finishes eighth (4 points), the lead is only 123 and the title waits.</p>
      <p><strong>Hamilton.</strong> Hamilton starts 111 points behind. If Antonelli wins and Hamilton finishes fifth (10 points), the gap becomes 126, more than the 125 left. If Hamilton finishes fourth (12 points), the gap is 124 and he stays mathematically alive.</p>
      <p><strong>Verstappen.</strong> He starts 119 behind. Even second place (18 points) behind an Antonelli win would leave him 126 back, so he cannot stay in the fight if Antonelli wins.</p>

      <h2>Our Read: Likely Soon, Less Likely in Austin</h2>
      <p>Clinching in Austin needs a win and two rivals to have bad days at the same time. Russell has been Antonelli's closest challenger all year in the same car, so even a Mercedes one-two with Antonelli in front would delay the title. Hamilton has also been scoring well for Ferrari. The more likely outcome is that Antonelli extends his lead in Texas and finishes the job in Mexico City or São Paulo. With 102 points in hand and only 150 to play for, though, the title is his to lose.</p>

      <h2>What a Title Would Mean</h2>
      <p>Antonelli became the youngest championship leader in Formula 1 history after the Japanese Grand Prix in March. He was also the first Italian to lead the standings since Alberto Ascari in 1953. Ascari, champion in 1952 and 1953, is the last Italian to win the drivers' title, so an Antonelli title would end a wait of more than seven decades.</p>
      <p>For a refresher on how points, sprints and tie-breaks work, see our <a href="/article/formula-1-explained-how-the-championship-and-points-system-work">Formula 1 championship explainer</a>.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>When is the United States Grand Prix?</h3>
      <p>Sunday 25 October 2026, at the Circuit of the Americas in Austin, Texas.</p>
      <h3>What does Antonelli need to win the title in Austin?</h3>
      <p>He must win the race, Russell must finish ninth or lower, and Hamilton must finish fifth or lower.</p>
      <h3>What happens if he does not clinch in Austin?</h3>
      <p>The title fight moves on to the Mexico City Grand Prix on 1 November, with 125 points still available.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Antonelli leads Russell by 102 points with six Grands Prix and 150 points left.</li>
        <li>He clinches in Austin only with a win, Russell ninth or lower and Hamilton fifth or lower.</li>
        <li>Russell finishing ninth would still be enough because Antonelli would win a tie-break on wins.</li>
        <li>A title would make him Italy's first world champion since Alberto Ascari in 1953.</li>
      </ul>
      <p><em>Standings and permutations are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'ucl-2026-27-matchday-2',
    slug: 'champions-league-matchday-2-six-things-we-learned',
    sources: [
      {
        publisher: 'UEFA',
        title: '2026/27 Champions League: All the league phase fixtures and results',
        url: 'https://www.uefa.com/uefachampionsleague/news/02a8-2174c9e9019d-f909a77bd77a-1000--2026-27-champions-league-all-the-league-phase-fixtures-a/',
        note: 'Official fixtures and results',
      },
      {
        publisher: 'NBC Sports',
        title: 'UEFA Champions League 2026-27: League phase schedule, scores, how to watch live',
        url: 'https://www.nbcsports.com/soccer/news/uefa-champions-league-2026-27-league-phase-schedule-scores-how-to-watch-live',
        note: 'Matchday 1 and 2 scores',
      },
      {
        publisher: 'Wikipedia',
        title: '2026–27 UEFA Champions League league phase',
        url: 'https://en.wikipedia.org/wiki/2026%E2%80%9327_UEFA_Champions_League_league_phase',
        note: 'League phase table after Matchday 2',
      },
    ],
    title: 'Champions League Matchday 2: Six Things We Learned',
    category: 'football',
    categoryLabel: 'Champions League',
    authorId: 'elvis',
    publishedAt: '2026-10-18T08:15:00Z',
    tags: ['Football', 'Champions League', 'Aston Villa', 'Analysis'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Crowd_at_Dora_Stadium.jpg/1280px-Crowd_at_Dora_Stadium.jpg',
    imageAlt: 'A football crowd at a stadium',
    imageCredit: 'Photo: TrickyH / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'Aston Villa hit Fenerbahçe for six, Inter are pointless, Bodø/Glimt beat Dortmund and Manchester City lost to PSG. What the second round of the league phase told us.',
    body: `
      <p>The second round of the 2026–27 Champions League league phase, played on 13 and 14 October, was full of goals and gave a few big clubs something to think about. Two games into an eight-game league phase, nothing is settled. But points dropped now can decide later who goes straight to the round of 16 (the top eight) and who goes into the play-off round (ninth to 24th). Here is what stood out.</p>

      <h2>1. Aston Villa Are the Form English Side</h2>
      <p>Villa beat Fenerbahçe 6–0, the biggest win of the round, after winning 3–2 at Club Brugge on the opening night. Two wins and a goal difference of +7 put them third, level on points and goal difference with Paris Saint-Germain and Barcelona. It is a striking contrast with their domestic form: Villa are in the bottom half of the Premier League table after seven games. This competition is clearly where their best football is happening so far.</p>

      <h2>2. Inter Have Nothing to Show for Two Games</h2>
      <p>Inter lost 2–1 at Real Madrid on Matchday 1, which was no disgrace. Losing 4–3 at home to Club Brugge is a different matter. They are one of the few established clubs with no points after two rounds. Eight games leave room to recover, but Inter now need wins from fixtures they would have expected to treat as routine.</p>

      <h2>3. Bodø/Glimt Bounced Back in Style</h2>
      <p>The Norwegian champions lost 5–0 at Bayern Munich on Matchday 1. A week later they beat Borussia Dortmund 1–0. Bodø/Glimt have built a reputation in recent seasons for beating far richer clubs in Europe, and Dortmund are the latest to find that out. Another Norwegian side, Viking, also drew 3–3 with Bayern, so Bayern have dropped two points to a team that lost its opening match 3–1 to Stuttgart.</p>

      <h2>4. Manchester City's Perfect Run Is Domestic Only</h2>
      <p>City won 2–0 at Porto on Matchday 1 and have won all seven of their Premier League games. But PSG beat them 4–2 in Manchester, and PSG now top the table on goals scored after beating Slovan Bratislava 6–1 in their first match. For City, it was a reminder that domestic form does not always carry over to Europe.</p>

      <h2>5. A Night for Attackers</h2>
      <p>Several scorelines look more like basketball than football. Liverpool won 6–3 at LASK, Real Madrid won 4–3 at Roma, Inter and Brugge shared seven goals, and Viking and Bayern shared six. Both Liverpool and Real Madrid have two wins, but conceding three goals each away from home is something both coaches will want fixed before the tougher fixtures arrive.</p>

      <h2>6. Manchester United Were Brought Back to Earth</h2>
      <p>United opened with a 4–0 home win over Azerbaijan's Sabah, then lost 2–0 at Atlético Madrid. That leaves them on three points. Atlético also lost on Matchday 1, 2–1 at Liverpool, so United have taken nothing from the one strong opponent they have faced so far.</p>

      <h2>The Table After Two Rounds</h2>
      <p>Nine teams have six points: PSG, Barcelona and Aston Villa (all +7), then Stuttgart, Liverpool, Sporting CP, Arsenal, Real Madrid and Real Betis. Arsenal have yet to concede after a 1–0 win at Napoli and a 3–0 home win over Lille. Bayern are tenth with four points.</p>
      <p>If the new 36-team format is still unfamiliar, our <a href="/article/the-champions-league-s-new-format-explained-how-the-league-phase-works">explainer on how the league phase works</a> covers the rules on qualification, seeding and tie-breaks.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who tops the Champions League table after Matchday 2?</h3>
      <p>Paris Saint-Germain, on six points and a goal difference of +7, level with Barcelona and Aston Villa.</p>
      <h3>How many teams qualify directly for the round of 16?</h3>
      <p>The top eight after eight matches. Teams finishing ninth to 24th go into a two-legged play-off round; the bottom 12 are eliminated.</p>
      <h3>When does the league phase end?</h3>
      <p>The final matchday is on 27 January 2027.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Aston Villa, PSG and Barcelona share top spot after two straight wins with a +7 goal difference each.</li>
        <li>Inter have no points after losing to Real Madrid and, at home, to Club Brugge.</li>
        <li>Bodø/Glimt beat Dortmund a week after losing 5–0 at Bayern; Viking held Bayern 3–3.</li>
        <li>Manchester City's perfect domestic start did not carry over, as PSG won 4–2 in Manchester.</li>
      </ul>
      <p><em>Results are from the sources below. The talking points are analysis.</em></p>
    `,
  },
  {
    id: 'pl-2026-27-maresca-record',
    slug: 'seven-from-seven-enzo-maresca-sets-a-premier-league-record-at-manchester-city',
    sources: [
      {
        publisher: 'Manchester City',
        title: 'City see off Ipswich as Maresca makes Premier League history',
        url: 'https://www.mancity.com/news/mens/man-city-ipswich-premier-league-match-report-october-2026-63927840',
        note: 'Club match report, 17 October 2026',
      },
      {
        publisher: 'The Hans India',
        title: 'Maresca equals best winning run to start of a managerial reign in Premier League',
        url: 'https://www.thehansindia.com/sports/maresca-equals-best-winning-run-to-start-of-a-managerial-reign-in-premier-league-1131593',
        note: 'The previous shared record of six wins',
      },
      {
        publisher: 'Manchester City',
        title: 'Haaland, Doku and Cherki fire City to victory at Liverpool',
        url: 'https://www.mancity.com/news/mens/liverpool-v-city-premier-league-match-report-october-2026-63927325',
        note: 'Club match report, Liverpool 0–3 City',
      },
      {
        publisher: 'Al Jazeera',
        title: 'Liverpool vs Man City: Premier League',
        url: 'https://www.aljazeera.com/sports/2026/10/10/liverpool-man-city-premier-league-isak-haaland-predictions-financial-breach',
        note: 'Context on the financial-rules case and appeal',
      },
      {
        publisher: 'Wikipedia',
        title: '2026–27 Premier League',
        url: 'https://en.wikipedia.org/wiki/2026%E2%80%9327_Premier_League',
        note: 'League table and managerial changes',
      },
    ],
    title: 'Seven From Seven: Enzo Maresca Sets a Premier League Record at Manchester City',
    category: 'football',
    categoryLabel: 'Premier League',
    authorId: 'elvis',
    publishedAt: '2026-10-19T08:00:00Z',
    tags: ['Football', 'Premier League', 'Manchester City', 'Enzo Maresca'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Etihad_Stadium.jpg/1280px-Etihad_Stadium.jpg',
    imageAlt: 'The Etihad Stadium, home of Manchester City',
    imageCredit: 'Photo: Cléria De Souza / CC BY 2.0 via Wikimedia Commons',
    summary:
      'A 3–2 win over Ipswich made Enzo Maresca the first manager to win his first seven Premier League games in charge of a club. How City have handled life after Guardiola, and what the table says.',
    body: `
      <p>Manchester City's 3–2 win over Ipswich Town on 17 October made Enzo Maresca the first manager in Premier League history to win his first seven league matches in charge of a club. Phil Foden scored once and Erling Haaland twice. City have 21 points from 21 and, after Saturday's games, were six clear of Arsenal at the top. For a club that lost Pep Guardiola in the summer, the transition could hardly have gone better on the domestic front.</p>

      <h2>Breaking a Shared Record</h2>
      <p>Six straight wins at the start of a Premier League reign had been done before. The previous record was shared by three managers, including Guardiola himself and Carlo Ancelotti. Maresca matched them with a 3–0 win at Anfield on 11 October, where Haaland, Jérémy Doku and Rayan Cherki scored. The Ipswich game took him clear on his own.</p>
      <p>It was not comfortable. Ipswich, promoted last season and now managed by Gary O'Neil, made City work for it, and Haaland had a third goal ruled out for offside. Seven wins, though, is seven wins.</p>

      <h2>Life After Guardiola</h2>
      <p>Guardiola resigned at the end of last season, and City appointed Maresca on 29 June 2026. It was a return: Maresca was one of Guardiola's assistants at City before going into management on his own. That background is the most likely explanation for how smooth the handover has been. The squad has not had to learn a completely new way of playing. Patient possession, full-backs moving into midfield and pressing high after losing the ball were all part of the Guardiola years, and they remain.</p>
      <p>The one blemish came in Europe: City lost 4–2 to Paris Saint-Germain in Manchester in the Champions League on 14 October. In the league, they have yet to drop a point.</p>

      <h2>A Cloud Over the Season</h2>
      <p>City's season is running alongside a serious off-field case. Al Jazeera reported before the Liverpool match that City had been found guilty of serious breaches of Premier League financial rules, and that the club was appealing. Maresca said publicly he expected City to win that appeal. We will report on the outcome when it is decided. For now it has not affected results on the pitch.</p>

      <h2>The Top of the Table</h2>
      <p>After Saturday 17 October's games (Arsenal and several others still had a match to play that weekend):</p>
      <ul>
        <li><strong>Manchester City</strong>: 21 points from 7 games</li>
        <li><strong>Arsenal</strong>: 15 from 6</li>
        <li><strong>Brighton</strong>: 13 from 6</li>
        <li><strong>Chelsea</strong>: 13 from 7</li>
        <li><strong>Liverpool</strong>: 12 from 7</li>
      </ul>
      <p>Manager changes were everywhere this summer. Xabi Alonso now runs Chelsea, and Andoni Iraola replaced the sacked Arne Slot at Liverpool. Promoted Hull City and Ipswich are both on nine points, in the top half. Tottenham are bottom with three points from six games.</p>

      <h2>Our Read</h2>
      <p>Records for winning streaks at the start of a season tend to say as much about the fixture list as the team. City's seven wins include victories away at Liverpool and Manchester United, so the run has not been built only on easy fixtures. A six-point lead in October is not decisive; title races are usually settled in the spring. But the question at City this summer was whether Guardiola's departure would cause a dip. Seven games in, there is no sign of one.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>What record did Enzo Maresca set?</h3>
      <p>He is the first manager to win his first seven Premier League matches in charge of a club.</p>
      <h3>When did Maresca become Manchester City manager?</h3>
      <p>He was appointed on 29 June 2026, after Pep Guardiola resigned.</p>
      <h3>Who scored in City's 3–2 win over Ipswich?</h3>
      <p>Phil Foden scored once and Erling Haaland twice.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Maresca's City have won all seven league games, a new record for the start of a managerial reign.</li>
        <li>After Saturday's games they led Arsenal by six points, with Arsenal still to play.</li>
        <li>The handover from Guardiola has been smooth on the pitch; the only defeat came against PSG in Europe.</li>
        <li>An appeal against a ruling on financial breaches hangs over the club's season.</li>
      </ul>
      <p><em>Facts are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'lol-worlds-2026-swiss-preview',
    slug: 'worlds-2026-swiss-stage-preview-can-t1-make-it-four-in-a-row',
    sources: [
      {
        publisher: 'Wikipedia',
        title: '2026 League of Legends World Championship',
        url: 'https://en.wikipedia.org/wiki/2026_League_of_Legends_World_Championship',
        note: 'Teams, seeds, schedule, venues and prize pool',
      },
      {
        publisher: 'esports.gg',
        title: 'LoL Worlds 2026 hub: Results, format, schedule, and more',
        url: 'https://esports.gg/guides/league-of-legends/worlds-2026-hub/',
        note: 'Swiss stage schedule and format',
      },
      {
        publisher: 'Liquipedia',
        title: '2026 World Championship',
        url: 'https://liquipedia.net/leagueoflegends/World_Championship/2026',
        note: 'Series formats',
      },
      {
        publisher: 'GosuGamers',
        title: 'Karmine Corp sweep MVK Esports, FURIA eliminate Cloud9 KIA in Day 2 of Worlds 2026 Play-Ins',
        url: 'https://www.gosugamers.net/lol/news/79364-karmine-corp-sweep-mvk-esports-furia-eliminate-cloud9-kia-on-day-2-of-worlds-2026-play-ins',
        note: 'Play-In results',
      },
    ],
    title: 'Worlds 2026 Swiss Stage Preview: Can T1 Make It Four in a Row?',
    category: 'esports',
    categoryLabel: 'League of Legends',
    authorId: 'elvis',
    publishedAt: '2026-10-18T08:30:00Z',
    tags: ['Esports', 'League of Legends', 'Worlds 2026', 'T1', 'Preview'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/2015_League_of_Legends_World_Championship_group_stage_%28123772787%29.jpg/1280px-2015_League_of_Legends_World_Championship_group_stage_%28123772787%29.jpg',
    imageAlt: 'Team banners and the trophy stand at the League of Legends World Championship venue',
    imageCredit: 'Photo: Bruce Liu / CC BY-SA 3.0 via Wikimedia Commons',
    summary:
      'Sixteen teams, five rounds, eight places in the knockouts. The Worlds 2026 Swiss stage starts in Texas on 23 October, with T1 chasing a fourth straight title.',
    body: `
      <p>The main event of the 2026 League of Legends World Championship begins on 23 October in Allen, Texas. Sixteen teams enter the Swiss stage, and eight will leave for the knockouts. Hanging over all of it is one question: can T1, champions in 2023, 2024 and 2025, become the first team to win four Worlds in a row?</p>

      <h2>Schedule and Venues</h2>
      <ul>
        <li><strong>Play-In</strong>: 15–18 October, Riot Games Arena, Los Angeles.</li>
        <li><strong>Swiss stage</strong>: 23–31 October, Credit Union of Texas Event Center, Allen, Texas.</li>
        <li><strong>Quarter-finals and semi-finals</strong>: 3–8 November, also in Allen.</li>
        <li><strong>Final</strong>: 14 November, Barclays Center, Brooklyn, New York.</li>
      </ul>
      <p>The base prize pool is US$5 million, with US$1 million for the winners.</p>

      <h2>How the Swiss Stage Works</h2>
      <p>Each round pairs teams with the same win-loss record. Three wins sends a team to the knockouts; three losses sends it home. Over five rounds, that leaves eight qualifiers. The first two rounds are best-of-one, so one bad draft or a single mistake can cost a team dearly. Matches that decide qualification or elimination are best-of-three. In round one, teams from the same region cannot meet. For the full background on the format, see our <a href="/article/league-of-legends-worlds-how-the-world-championship-works">guide to how Worlds works</a>.</p>

      <h2>The Sixteen Teams</h2>
      <ul>
        <li><strong>Korea (LCK)</strong>: Gen.G (season champions), Hanwha Life Esports (runners-up and MSI 2026 winners), T1, Dplus KIA.</li>
        <li><strong>China (LPL)</strong>: Anyone's Legend, Bilibili Gaming, Top Esports, Invictus Gaming.</li>
        <li><strong>EMEA (LEC)</strong>: G2 Esports, Movistar KOI.</li>
        <li><strong>North America (LCS)</strong>: Team Liquid Alienware, LYON.</li>
        <li><strong>Asia-Pacific (LCP)</strong>: Team Secret Whales, CTBC Flying Oyster.</li>
        <li><strong>Brazil (CBLOL)</strong>: Los Grandes.</li>
        <li><strong>Play-In winner</strong>: Karmine Corp or MVK Esports.</li>
      </ul>

      <h2>The Last Ticket: Karmine Corp vs MVK</h2>
      <p>The final Swiss spot goes to the winner of today's Play-In decider (18 October) between Karmine Corp, the LEC's third team, and MVK Esports from the LCP. Karmine Corp have looked the strongest team in Los Angeles. They edged Cloud9 KIA 3–2 and then swept MVK 3–0. MVK came back through the lower bracket, beating FURIA 3–1. FURIA and Cloud9 KIA are out.</p>

      <h2>The Favourites</h2>
      <p><strong>T1</strong> arrive as the third LCK seed, which is a familiar position for them: they have often done better at Worlds than their domestic record suggested. Four straight titles would be unprecedented. <strong>Gen.G</strong> won the LCK season and are the most consistent team in the world over the past few years, but still lack a recent Worlds title. <strong>Hanwha Life</strong> won MSI this year, so they have already beaten the best teams in the world at an international event in 2026. Of the Chinese teams, <strong>Anyone's Legend</strong> come in as the LPL's top seed and <strong>Bilibili Gaming</strong> have the most experience of deep runs.</p>

      <h2>The Teams to Watch</h2>
      <p><strong>G2 Esports</strong> are Europe's best hope and are in Pool 1 for the draw, so they avoid the other top seeds in round one. The two North American teams play with home support in Texas. Team Liquid Alienware and LYON would both be happy just to reach the knockouts. In the best-of-one opening rounds, a team from a smaller region can steal a win off anyone.</p>

      <h2>Our Read</h2>
      <p>On form, the title is most likely to go to a Korean team. All four LCK teams are realistic quarter-finalists, and three of them (Gen.G, Hanwha Life and T1) have a real case to win it. T1's record over the last three years is too strong to bet against, but HLE's MSI win means they have beaten the best teams in the world more recently than anyone else. Expect the LPL's top two to reach the knockouts, and expect at least one surprise from the best-of-one rounds.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>When does the Worlds 2026 Swiss stage start?</h3>
      <p>23 October 2026, in Allen, Texas. It runs until 31 October.</p>
      <h3>Where is the Worlds 2026 final?</h3>
      <p>The Barclays Center in Brooklyn, New York, on 14 November 2026.</p>
      <h3>Who are the defending champions?</h3>
      <p>T1, who won in 2023, 2024 and 2025.</p>
      <h3>How much prize money is there?</h3>
      <p>The base prize pool is US$5 million, with US$1 million for the champions.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Sixteen teams play the Swiss stage from 23 to 31 October; eight reach the knockouts.</li>
        <li>T1 are trying to become the first team to win four Worlds titles in a row.</li>
        <li>Gen.G (LCK champions) and Hanwha Life (MSI 2026 winners) are their strongest rivals.</li>
        <li>The final is at the Barclays Center in Brooklyn on 14 November.</li>
      </ul>
      <p><em>Schedule and team facts are from the sources below. The favourites and "Our Read" sections are analysis.</em></p>
    `,
  },
  {
    id: 'messi-argentina-farewell',
    slug: 'messi-s-last-tango-how-argentina-said-goodbye-to-its-eternal-captain',
    sources: [
      {
        publisher: 'ABC News (Associated Press)',
        title: 'Argentina bids Messi farewell in final national team match, ending an era',
        url: 'https://abcnews.com/Sports/wireStory/argentina-bids-messi-farewell-final-national-team-match-137042826',
        note: 'Match report, 6 October 2026',
      },
      {
        publisher: 'ITV News',
        title: 'Messi caps Argentina farewell with a penalty and 2 assists in a 3-0 win over Benin',
        url: 'https://www.itv.com/news/2026-10-07/argentina-bids-farewell-to-messi-21-years-126-goals-and-a-world-cup',
        note: 'Scorers and minutes',
      },
      {
        publisher: 'CBS Sports',
        title: 'Lionel Messi announces international retirement: Argentina star won 2022 World Cup and was runner up in 2026',
        url: 'https://www.cbssports.com/soccer/news/lionel-messi-retirement-argentina-2022-world-cup-s-runner-2026/',
        note: 'Retirement announcement, 31 August 2026',
      },
      {
        publisher: 'NBC News',
        title: 'Lionel Messi retires from Argentina national team after six World Cup appearances',
        url: 'https://www.nbcnews.com/sports/soccer/lionel-messi-argentina-soccer-national-team-world-cup-retire-rcna595342',
        note: 'Background to the decision',
      },
    ],
    title: 'Messi’s Last Tango: How Argentina Said Goodbye to Its Eternal Captain',
    category: 'football',
    categoryLabel: 'Football',
    authorId: 'elvis',
    publishedAt: '2026-10-21T08:00:00Z',
    tags: ['Football', 'Lionel Messi', 'Argentina', 'Feature'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Lionel_Messi_WC2022.jpg',
    imageAlt: 'Lionel Messi playing for Argentina',
    imageCredit: 'Photo: Hossein Zohrevand / CC BY 4.0 via Wikimedia Commons',
    summary:
      'Lionel Messi scored a penalty and set up two goals in a 3–0 win over Benin in Buenos Aires, his 208th and final match for Argentina. How the night unfolded, and what his international career added up to.',
    body: `
      <p>Lionel Messi played his last match for Argentina on 6 October 2026, a 3–0 friendly win over Benin at the Monumental in Buenos Aires. He set up the first two goals and scored the third from the penalty spot. The Argentine federation called the occasion "the last tango". It was his 208th appearance for his country, 21 years after his first.</p>

      <h2>The Match</h2>
      <p>The goals came in the second half, and Messi was involved in all three:</p>
      <ul>
        <li><strong>48'</strong>: Nicolás Otamendi scored from a Messi corner. Otamendi was a teammate in the 2022 World Cup-winning side.</li>
        <li><strong>61'</strong>: Nicolás Paz scored from a Messi pass.</li>
        <li><strong>About 71'</strong>: Messi scored a left-footed penalty, his 126th goal for Argentina.</li>
      </ul>
      <p>More than 85,000 tickets sold out within 90 minutes of going on sale. Players from Argentina's 1978, 1986 and 2022 World Cup-winning squads came back for the night. A banner at midfield called him the "Eternal Captain". At the final whistle his teammates gathered round to applaud him, and he took a last lap of the pitch.</p>

      <h2>Why He Stepped Away Now</h2>
      <p>Messi announced his retirement from the national team on 31 August, six weeks after Argentina lost the World Cup final 1–0 to Spain after extra time. According to NBC News, he wrote his farewell message on 21 July, two days after the final. His father, Jorge, died on 8 August, and Messi said the loss reinforced his decision. In his message he also pointed to the young players coming through, saying they deserved their chance.</p>
      <p>This is not the first time he has retired from international football. In 2016, after losing a Copa América final, he said he was finished with the national team and then changed his mind. This time the farewell match makes the decision feel final.</p>

      <h2>The International Career in Numbers</h2>
      <ul>
        <li><strong>208</strong> matches and <strong>126</strong> goals, both Argentina records.</li>
        <li><strong>1</strong> World Cup (2022) and <strong>2</strong> Copa América titles.</li>
        <li><strong>6</strong> World Cups played, from 2006 to 2026, with <strong>21</strong> World Cup goals, second on the all-time list behind Kylian Mbappé.</li>
        <li><strong>3</strong> World Cup finals: lost in 2014 and 2026, won in 2022.</li>
      </ul>

      <h2>What Comes Next</h2>
      <p>Messi is not retiring from football. He continues at Inter Miami in Major League Soccer, where his contract runs to the end of the 2028 season. For Argentina, the job now is to build a team that no longer revolves around him. After two decades in which the national team's plans started with Messi, that will be the biggest change the team has faced in a generation.</p>

      <h2>Our Read</h2>
      <p>Few great players get to choose their ending. Messi lost a World Cup final in his last tournament and still got the farewell most players can only imagine. He was involved in every goal, in front of a full Monumental, with three generations of world champions watching. He finished his Argentina career as he played most of it, making the decisive passes as well as scoring.</p>
      <p>For the full story of his World Cup career, read our feature on <a href="/article/lionel-messi-the-world-cup-journey-to-glory-in-2022">Messi's road to glory in 2022</a>.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>When was Messi's last match for Argentina?</h3>
      <p>6 October 2026, a 3–0 friendly win over Benin in Buenos Aires.</p>
      <h3>How many goals did Messi score for Argentina?</h3>
      <p>126, in 208 matches.</p>
      <h3>Is Messi still playing football?</h3>
      <p>Yes. He plays for Inter Miami in MLS, with a contract running through 2028.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Messi's last Argentina match was a 3–0 win over Benin; he scored a penalty and set up the other two goals.</li>
        <li>He ends with 126 goals in 208 matches over 21 years, both national records.</li>
        <li>He announced his retirement on 31 August, six weeks after losing the World Cup final to Spain.</li>
        <li>He continues his club career at Inter Miami.</li>
      </ul>
      <p><em>Match facts are from the sources below. The "Our Read" section is analysis.</em></p>
    `,
  },
  {
    id: 'wc-2026-review-spain',
    slug: 'spain-win-the-2026-world-cup-how-the-first-48-team-tournament-was-decided',
    sources: [
      {
        publisher: 'CBS News',
        title: 'Spain wins 2026 FIFA World Cup with grueling 1-0 victory over Argentina',
        url: 'https://www.cbsnews.com/news/2026-fifa-world-cup-final-spain-argentina-sunday/',
        note: 'Final report: goal, shots, red card and Spain’s records',
      },
      {
        publisher: 'NBC Bay Area',
        title: 'Spain vs Portugal: score and Cristiano Ronaldo’s World Cup exit',
        url: 'https://www.nbcbayarea.com/world-cup/spain-portugal-score-cristiano-ronaldo/4109553/',
        note: 'Round-of-16 report, 6 July 2026',
      },
      {
        publisher: 'theScore',
        title: 'England defeats France in 10-goal World Cup thriller to claim 3rd place',
        url: 'https://www.thescore.com/news/3567778',
        note: 'Third-place play-off report, including both semi-final results',
      },
      {
        publisher: 'NBC Sports',
        title: '2026 World Cup award winners: Golden Boot, Golden Ball, Best Young Player, Golden Glove',
        url: 'https://www.nbcsports.com/soccer/news/2026-world-cup-award-winners-golden-boot-golden-ball-best-young-player-golden-glove',
        note: 'Official tournament awards',
      },
    ],
    title: 'Spain Win the 2026 World Cup: How the First 48-Team Tournament Was Decided',
    category: 'football',
    categoryLabel: 'World Cup',
    authorId: 'elvis',
    publishedAt: '2026-10-18T07:30:00Z',
    isWorldCup: true,
    isFeatured: true,
    tags: ['World Cup', 'Spain', 'Argentina', 'Analysis', 'Review'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/FIFA_World_Cup_Trophy_%28Ank_Kumar%2C_Infosys_Limited%29_02.jpg/1280px-FIFA_World_Cup_Trophy_%28Ank_Kumar%2C_Infosys_Limited%29_02.jpg',
    imageAlt: 'The FIFA World Cup trophy, won by Spain in 2026',
    imageCredit: 'Photo: Ank Kumar / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'Spain beat Argentina 1–0 after extra time to win their second World Cup. A look back at how they did it, what the 48-team format changed, and which pre-tournament assumptions turned out wrong.',
    body: `
      <p>Spain are world champions for the second time. They beat defending champions Argentina 1–0 after extra time in the final at MetLife Stadium in New Jersey on 19 July 2026. Ferran Torres scored the only goal in the 106th minute. Three months on, with the results settled and the awards handed out, this is our look back at how the first 48-team World Cup was won, and what it tells us about the format.</p>

      <h2>The Final: Control Without a Goal, Then One Was Enough</h2>
      <p>For 90 minutes Spain had the ball and Argentina had the scoreline. CBS News' report on the final records that Spain outshot Argentina 20–3 over the match and that Argentina did not have a shot in regulation time. Spain took 15 shots in that period and could not beat Emiliano Martínez, who made a record number of saves for a World Cup final.</p>
      <p>The match turned in stoppage time at the end of the second half. Enzo Fernández was sent off for a second yellow card, and Argentina played the whole of extra time with ten men. The winner came early in the second period of extra time. Torres, who had come off the bench in the 62nd minute, reacted first to a bouncing ball in the box and shot just under the crossbar. It was his first goal of the tournament.</p>
      <p>The goal mattered, but so did the substitution. Spain's coach Luis de la Fuente, 65, sent on a fresh forward to face a tiring defence, and that forward decided the final. According to CBS News, de la Fuente is now the oldest coach to win a World Cup.</p>

      <h2>The Road to New Jersey</h2>
      <p>Spain's knockout run tested them against two of the pre-tournament favourites and an old Iberian rival:</p>
      <ul>
        <li><strong>Round of 16, 6 July</strong>: Spain 1–0 Portugal. Mikel Merino scored in stoppage time, set up by Ferran Torres. It ended Cristiano Ronaldo's last World Cup.</li>
        <li><strong>Semi-final, 14 July</strong>: France 0–2 Spain. France had been many people's favourites after a strong start to the tournament.</li>
        <li><strong>Final, 19 July</strong>: Spain 1–0 Argentina, after extra time.</li>
      </ul>
      <p>In the other semi-final, Argentina beat England 2–1. England then beat France 6–4 in the third-place play-off, the first time England had won that match.</p>

      <h2>Why Spain Won: A Defence That Barely Bent</h2>
      <p>The headline numbers are about goals scored, but Spain's title was built on goals not conceded. CBS News reports that they let in one goal in eight matches, the fewest ever conceded by a World Cup champion. Their goalkeeper Unai Simón won the Golden Glove, and the 19-year-old centre-back Pau Cubarsí was named Best Young Player.</p>
      <p>This is our reading of it: in a tournament with an extra knockout round, conceding rarely is worth more than scoring freely. Every extra match is another chance for one mistake to end a campaign. Spain's three knockout wins shown above were by one or two goals, and they kept a clean sheet in every one of them. A team that relies on outscoring opponents has to keep doing it for eight games. A team that hardly concedes only needs one goal at the right moment, which is exactly how Spain won both the round of 16 and the final.</p>

      <h2>The Awards</h2>
      <ul>
        <li><strong>Golden Ball (best player)</strong>: Rodri (Spain). Lionel Messi took the Silver Ball and Kylian Mbappé the Bronze.</li>
        <li><strong>Golden Boot (top scorer)</strong>: Kylian Mbappé (France), 10 goals. He is the first player to win it at two tournaments in a row, and he finished with 22 career World Cup goals, a new record.</li>
        <li><strong>Golden Glove (best goalkeeper)</strong>: Unai Simón (Spain).</li>
        <li><strong>Best Young Player</strong>: Pau Cubarsí (Spain).</li>
      </ul>
      <p>Three of the four individual awards went to Spanish players, and the one that did not went to the player Spain had shut out in the semi-final.</p>

      <h2>What the Tournament Overturned</h2>
      <p>Before the tournament, we noted that no European team had ever won a World Cup held in the Americas. Every one of those tournaments had been won by a South American side. Spain ended that run, and did it by beating a South American team in the final.</p>
      <p>CBS News also reports two other firsts. Spain are the first country to hold the men's and women's World Cup titles at the same time. Their unbeaten run reached 38 matches, the longest by any European national team.</p>
      <p>The expanded format did not produce a surprise winner. All four semi-finalists (Spain, Argentina, France and England) were former champions, and all were on the list of favourites before a ball was kicked. More teams did not mean more upsets at the sharp end. The extra round of 32 mostly gave the strongest squads one more game to get through.</p>

      <h2>The End of an Era</h2>
      <p>The tournament also closed the Messi and Ronaldo era at World Cups. Ronaldo became the first player to score at six World Cups before Spain knocked Portugal out. Messi scored eight goals and reached a third final. On 31 August he announced his retirement from the Argentina national team, so his World Cup total stays at 21, one behind Mbappé.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who won the 2026 World Cup?</h3>
      <p>Spain, beating Argentina 1–0 after extra time in the final on 19 July 2026 at MetLife Stadium, New Jersey.</p>
      <h3>Who scored the winning goal in the 2026 final?</h3>
      <p>Ferran Torres, in the 106th minute, after coming on as a substitute.</p>
      <h3>How many World Cups have Spain won?</h3>
      <p>Two: 2010 and 2026.</p>
      <h3>Who won the Golden Ball at the 2026 World Cup?</h3>
      <p>Rodri of Spain.</p>
      <h3>Who finished third?</h3>
      <p>England, who beat France 6–4 in the third-place play-off.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Spain won their second World Cup, beating Argentina 1–0 after extra time; the winner came from a substitute, Ferran Torres.</li>
        <li>Spain conceded once in eight matches, the fewest by any champion, and won three of the four main individual awards.</li>
        <li>They are the first European team to win a World Cup held in the Americas.</li>
        <li>The first 48-team tournament produced no surprise semi-finalists: all four were former champions.</li>
      </ul>
      <p><em>This article combines reported match facts, linked in the sources below, with our own analysis. The analysis sections are opinion.</em></p>
    `,
  },
  {
    id: 'wc-2026-guide',
    sources: [
      {
        publisher: 'FIFA',
        title: 'How the FIFA World Cup 26 will work with 48 teams',
        url: 'https://www.fifa.com/en/articles/article-fifa-world-cup-2026-mexico-canada-usa-new-format-tournament-football-soccer',
        note: 'Official explanation of the 48-team format and round of 32',
      },
      {
        publisher: 'FIFA',
        title: 'FIFA World Cup 2026: hosts, cities and dates',
        url: 'https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/fifa-world-cup-2026-hosts-cities-dates-usa-mexico-canada',
        note: 'Official host-city and venue list',
      },
      {
        publisher: 'FIFA',
        title: 'FIFA World Cup 2026 match schedule, fixtures and stadiums',
        url: 'https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/match-schedule-fixtures-results-teams-stadiums',
        note: 'Official schedule, dates and kick-off times',
      },
      {
        publisher: 'CBS News',
        title: 'Spain wins 2026 FIFA World Cup with grueling 1-0 victory over Argentina',
        url: 'https://www.cbsnews.com/news/2026-fifa-world-cup-final-spain-argentina-sunday/',
        note: 'Report on the final, 19 July 2026',
      },
    ],
    title: 'FIFA World Cup 2026: Everything You Need to Know About the 48-Team Tournament',
    category: 'football',
    categoryLabel: 'World Cup',
    authorId: 'elvis',
    publishedAt: '2026-06-01T09:00:00Z',
    updatedAt: '2026-10-18T09:00:00Z',
    isWorldCup: true,
    isFeatured: true,
    isTrending: true,
    tags: ['World Cup', 'FIFA', 'USA', 'Canada', 'Mexico'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/FIFA_World_Cup_Trophy_%28Ank_Kumar%2C_Infosys_Limited%29_01.jpg/1280px-FIFA_World_Cup_Trophy_%28Ank_Kumar%2C_Infosys_Limited%29_01.jpg',
    imageAlt: 'The FIFA World Cup trophy',
    imageCredit: 'Photo: Ank Kumar / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'The 2026 FIFA World Cup is the biggest in history — 48 teams, three host nations and 104 matches across North America.',
    body: `
      <p><strong>Update, 18 October 2026:</strong> the tournament is over. Spain won it, beating defending champions Argentina 1–0 after extra time in the final at MetLife Stadium on 19 July, with Ferran Torres scoring in the 106th minute. This guide was written before the opening match and is kept as a record of how the 48-team format was set up. For how it played out, read our <a href="/article/spain-win-the-2026-world-cup-how-the-first-48-team-tournament-was-decided">full review of Spain's win</a>.</p>
      <p>The 2026 FIFA World Cup is set to be the biggest and most ambitious tournament in the competition's history. For the first time, it will be co-hosted by three nations — the United States, Canada and Mexico — and expanded to <strong>48 teams</strong> playing <strong>104 matches</strong> across <strong>16 host cities</strong>. Here is everything you need to know before a ball is kicked.</p>
      <h2>A Tournament of Firsts</h2>
      <p>2026 breaks new ground in several ways. It is the first World Cup hosted by three countries, the first with 48 teams (up from 32), and the first to feature a brand-new knockout round — the round of 32. Mexico's Estadio Azteca also becomes the first stadium ever to host matches at three different World Cups, having previously staged the 1970 and 1986 finals.</p>
      <h2>How the New 48-Team Format Works</h2>
      <p>The 48 qualified nations are drawn into <strong>12 groups of four</strong>. Each team plays the other three in its group once. From there:</p>
      <ul>
        <li>The <strong>top two from each group</strong> advance automatically — that is 24 teams.</li>
        <li>The <strong>eight best third-placed teams</strong> across all 12 groups also progress.</li>
        <li>That fills a 32-team knockout bracket: round of 32, round of 16, quarter-finals, semi-finals and the final.</li>
      </ul>
      <p>The expansion means more nations than ever get a shot at the global stage, and a strong third-place finish can still be enough to survive — raising the stakes in every final group match.</p>
      <h2>The Three Hosts and 16 Cities</h2>
      <p>Matches are spread across North America: <strong>11 cities in the USA</strong> (including New York/New Jersey, Los Angeles, Dallas, Atlanta, Miami, Seattle, Philadelphia, Houston, Kansas City, Boston and the San Francisco Bay Area), <strong>three in Mexico</strong> (Mexico City, Guadalajara, Monterrey) and <strong>two in Canada</strong> (Toronto and Vancouver).</p>
      <h2>Key Dates</h2>
      <p>The tournament runs from <strong>11 June to 19 July 2026</strong>. The opening match is at the Estadio Azteca in Mexico City, and the final will be played at MetLife Stadium in New Jersey. The group stage occupies the first fortnight, with the knockout rounds filling the back half.</p>
      <h2>The Favourites</h2>
      <p>Reigning champions Argentina, alongside perennial powers France, Brazil, Spain, England and Germany, head the betting. But the expanded field and gruelling North American summer — long travel and high heat — could level the playing field and open the door for dark horses such as Morocco, Portugal and a home-advantaged USA.</p>
      <h2>What Makes 2026 Different</h2>
      <p>Beyond the format, the logistics are unprecedented. With venues stretching from Vancouver to Miami, squads face long flights and a mix of climates, including several climate-controlled indoor stadiums. Squad depth and clever rotation may matter more than ever before.</p>
            <h2>How the Field Grew Across the Confederations</h2>
      <p>Expanding to 48 teams meant every confederation received a larger allocation of qualifying places, widening the door for nations that had rarely, or never, reached the finals. Qualification is run separately by each regional body — Europe (UEFA), South America (CONMEBOL), Africa (CAF), Asia (AFC), North and Central America (CONCACAF) and Oceania (OFC) — over a campaign lasting the best part of two years. As co-hosts, the United States, Canada and Mexico took their places automatically, a long-standing World Cup tradition. The tournament has grown steadily over the decades — from 16 teams to 24 in 1982, to 32 in 1998, and now to 48 — each expansion broadening football's global reach and giving a wider spread of playing cultures a place on the sport's biggest stage.</p>
      <h2>The Round of 32 and the Demands on Squads</h2>
      <p>The new round of 32 adds an extra knockout tie before the stages fans already know. For the teams that go deepest, that means potentially playing eight matches rather than seven to lift the trophy. Combined with a North American summer and venues separated by thousands of miles, the physical toll is significant. Managers will lean heavily on squad depth, rotating players to manage fatigue, guard against injury and cope with contrasting climates. The ability to freshen a side without weakening it — and to adapt tactically across a longer run — could prove as decisive as star quality.</p>
      <h2>Three Hosts, One Tournament</h2>
      <p>Staging a World Cup across three countries is a logistical undertaking on a scale never attempted before. Organisers must coordinate travel, training bases, security and border arrangements between the United States, Canada and Mexico, while spreading matches so that host cities and supporters are not overburdened. For fans, the shared model offers the chance to follow a team across genuinely different environments, from Canadian cities in the north to the heat and altitude of Mexico. For the teams, choosing a base camp and planning internal travel becomes an early strategic decision that can shape a whole campaign.</p>
      <h2>Time Zones, Broadcasting and the Fan Experience</h2>
      <p>With venues stretching across several North American time zones, kick-off times must balance the needs of local crowds against a worldwide television audience. For viewers in Europe, Africa and Asia, many matches will fall in the evening or late at night, while the Americas enjoy more convenient scheduling. The wide geography also shapes ticketing and travel budgets for visiting supporters, who may need to plan carefully around long internal flights. Even so, the tournament's reach into major population centres promises large, vibrant crowds and one of the most widely broadcast sporting events ever held.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>How many teams are in the 2026 World Cup?</h3>
      <p>48 — up from 32 at previous tournaments.</p>
      <h3>How many matches will be played?</h3>
      <p>104 in total, compared with 64 in 2022.</p>
      <h3>Where is the 2026 World Cup final?</h3>
      <p>At MetLife Stadium in New Jersey, USA, on 19 July 2026.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>First 48-team, three-nation World Cup — bigger than any before it.</li>
        <li>12 groups of four feed a new 32-team knockout round.</li>
        <li>Runs 11 June–19 July 2026 across 16 cities in the USA, Canada and Mexico.</li>
      </ul>
    `,
  },
  {
    id: 'wc-2026-groups',
    sources: [
      {
        publisher: 'FIFA',
        title: 'How the FIFA World Cup 26 will work with 48 teams',
        url: 'https://www.fifa.com/en/articles/article-fifa-world-cup-2026-mexico-canada-usa-new-format-tournament-football-soccer',
        note: 'Official explanation of the 48-team format and round of 32',
      },
      {
        publisher: 'FIFA',
        title: 'Teams in the FIFA World Cup 2026: full 48-team list',
        url: 'https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/teams',
        note: 'Official list of qualified teams',
      },
    ],
    title: 'World Cup 2026 Group Stage Explained: How the New Round of 32 Works',
    category: 'football',
    categoryLabel: 'World Cup',
    authorId: 'elvis',
    publishedAt: '2026-06-05T10:00:00Z',
    isWorldCup: true,
    isTrending: true,
    tags: ['World Cup', 'Format', 'Group Stage'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/2015_FIFA_Women%27s_World_Cup_Final_at_BC_Place_2015-07-05_%2819495660835%29.jpg/1280px-2015_FIFA_Women%27s_World_Cup_Final_at_BC_Place_2015-07-05_%2819495660835%29.jpg',
    imageAlt: 'A packed World Cup match in a full stadium',
    imageCredit: 'Photo: apasciuto / CC BY 2.0 via Wikimedia Commons',
    summary:
      'The expanded 48-team format introduces a round of 32 for the first time. Here is how qualification from the groups works.',
    body: `
      <p>The expanded 2026 World Cup introduces a knockout round that has never existed before — the round of 32 — fundamentally changing how teams approach the group stage. It is the biggest structural overhaul of the tournament since the field grew to 32 teams in 1998, and it rewards a different kind of group-stage strategy. Here is exactly how qualification from the groups works, why the format changed, and what it means on the pitch.</p>

      <h2>Twelve Groups of Four</h2>
      <p>The 48 teams are split into 12 groups of four. Each side plays the other three in its group once, meaning every team is guaranteed at least three matches before any potential exit. That guarantee matters: it was one of FIFA's main arguments for expansion, ensuring smaller nations making their World Cup debut get a meaningful run of fixtures rather than a fleeting cameo.</p>

      <h2>Why FIFA Scrapped Its First Plan</h2>
      <p>The 12-groups-of-four structure was not the original blueprint. FIFA initially proposed 16 groups of three teams, but that idea drew heavy criticism: three-team groups risk a decisive final match where two sides could engineer a result that eliminates the third — the very kind of collusion the simultaneous final-round kick-offs are designed to prevent. After the drama of the 2022 group stage, FIFA reverted to four-team groups, accepting a longer tournament (104 matches instead of a planned 80) in exchange for fairer, more competitive groups.</p>

      <h2>Who Advances</h2>
      <ul>
        <li>The <strong>top two</strong> in each group qualify automatically — 24 teams.</li>
        <li>The <strong>eight best third-placed teams</strong> across all 12 groups also go through.</li>
        <li>Together that produces a 32-team knockout bracket.</li>
      </ul>
      <p>In other words, 32 of the 48 teams — two-thirds of the field — survive the group stage. Only 16 go home after three games.</p>

      <h2>How the Best Third-Placed Teams Are Ranked</h2>
      <p>When comparing third-placed teams from different groups, the ranking is decided by points first, then goal difference, then goals scored, and finally fair-play (disciplinary) record and drawing of lots if teams are still level. This makes goal difference and discipline genuinely important from the very first match — a late consolation goal in a heavy defeat, or avoiding a needless second yellow card, could be the difference between a place in the round of 32 and an early flight home. The "best third-placed" mechanism is not new in itself: it was used successfully at the 24-team Euro 2016 and Euro 2024, and 2026 simply scales it up.</p>

      <h2>Why the Round of 32 Matters</h2>
      <p>In the old 32-team format, eight groups sent 16 teams straight to the round of 16. The new system adds an extra knockout round before it, lengthening the tournament and giving more nations a meaningful path deep into the competition. For a debutant or a smaller footballing country, reaching a World Cup knockout stage — once a near-impossible dream — is now a realistic target, which changes how those teams set up and how their fans approach the tournament.</p>

      <h2>Strategic Implications</h2>
      <p>Because a strong third-place finish can be enough to advance, coaches face a genuine dilemma. Win your group and you may earn a theoretically easier knockout path and more rest; play it too safe and you risk slipping to third and a tougher draw — or missing out altogether if other groups produce stronger third-placed sides. There are fewer true "dead rubbers", and final-round group matches carry heightened drama as teams scramble for one of the eight wildcard places, often without knowing the exact points total they need until other groups finish. Expect more managers chasing goals late in group games than in any previous World Cup.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>How many teams qualify from each group?</h3>
      <p>The top two automatically, with eight more of the best third-placed teams advancing overall — 32 of 48 teams in total.</p>
      <h3>What is the round of 32?</h3>
      <p>A brand-new opening knockout round created by the 48-team format, played before the round of 16.</p>
      <h3>How is a third-placed team's ranking decided?</h3>
      <p>By points, then goal difference, then goals scored, then disciplinary record, and finally drawing of lots.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>12 groups of four; the top two plus the eight best third-placed teams reach the round of 32.</li>
        <li>FIFA chose four-team groups over its original three-team plan to keep groups fair and competitive.</li>
        <li>Goal difference, goals scored and discipline can decide the eight wildcard places — making every minute count.</li>
        <li>The format means more meaningful matches, fewer dead rubbers, and a realistic knockout path for smaller nations.</li>
      </ul>
    `,
  },
  {
    id: 'wc-2026-contenders',
    sources: [
      {
        publisher: 'FIFA',
        title: 'Teams in the FIFA World Cup 2026: full 48-team list',
        url: 'https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/teams',
        note: 'Official list of qualified teams',
      },
      {
        publisher: 'FIFA',
        title: 'How the FIFA World Cup 26 will work with 48 teams',
        url: 'https://www.fifa.com/en/articles/article-fifa-world-cup-2026-mexico-canada-usa-new-format-tournament-football-soccer',
        note: 'Official explanation of the 48-team format and round of 32',
      },
      {
        publisher: 'CBS News',
        title: 'Spain wins 2026 FIFA World Cup with grueling 1-0 victory over Argentina',
        url: 'https://www.cbsnews.com/news/2026-fifa-world-cup-final-spain-argentina-sunday/',
        note: 'Report on the final, 19 July 2026',
      },
      {
        publisher: 'theScore',
        title: 'England defeats France in 10-goal World Cup thriller to claim 3rd place',
        url: 'https://www.thescore.com/news/3567778',
        note: 'Third-place play-off report, including both semi-final results',
      },
    ],
    title: 'Title Contenders for World Cup 2026: The Favourites and the Dark Horses',
    category: 'football',
    categoryLabel: 'World Cup',
    authorId: 'elvis',
    publishedAt: '2026-06-08T11:00:00Z',
    updatedAt: '2026-10-18T09:00:00Z',
    isWorldCup: true,
    tags: ['World Cup', 'Analysis', 'Brazil', 'France', 'Argentina'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Argentina_national_football_team_-_1_-_2022.jpg/1280px-Argentina_national_football_team_-_1_-_2022.jpg',
    imageAlt: 'The Argentina national football team, reigning world champions',
    imageCredit: 'Photo: Argentina.gob.ar / CC BY 4.0 via Wikimedia Commons',
    summary:
      'Defending champions Argentina, France and Brazil headline the favourites — but several dark horses could spring a surprise.',
    body: `
      <p><strong>Update, 18 October 2026:</strong> this preview was published before the tournament. Spain won the World Cup, beating Argentina 1–0 after extra time in the final. England beat France 6–4 in the third-place play-off. The original preview follows unchanged, and a section at the end looks at what it got right and wrong.</p>
      <p>As the 2026 World Cup gets under way, the usual heavyweights once again lead the betting — but the expanded format and gruelling North American summer could level the playing field more than at any tournament in memory. Here is a clear-eyed look at the favourites, the genuine dark horses, and the structural factors that could decide where the trophy ends up.</p>

      <h2>The Favourites</h2>
      <p><strong>Argentina</strong> arrive as defending champions, blending the experience of their 2022 winners with a steady stream of emerging talent — though the open question is how their oldest stars hold up over a longer, hotter tournament. <strong>France</strong> remain the benchmark for depth: they can lose first-choice players and barely weaken, and they have reached two of the last three finals. <strong>Brazil</strong> never lack attacking riches and arrive under pressure to end a wait for a sixth star that stretches back to 2002. <strong>Spain</strong>, European champions and built on a relentless possession game, and <strong>England</strong>, with one of the deepest attacking pools in the world, both carry the "best squad never to convert it" tag. <strong>Germany</strong>, traditionally slow starters who peak in knockouts, can never be discounted.</p>

      <h2>The Dark Horses</h2>
      <p><strong>Morocco</strong> are the obvious one. Their run to the 2022 semi-finals — beating Spain and Portugal along the way — was no fluke, and they have continued to develop a golden generation. The <strong>USA</strong>, as co-hosts with an athletic, youthful core, have the crowds, the familiarity with the venues and the motivation to go beyond their usual ceiling. <strong>Portugal</strong> still possess elite individual quality and will want a major trophy for their veteran talisman before he bows out. The <strong>Netherlands</strong> are perennial deep-runners, and a side like <strong>Croatia</strong> has shown twice in recent cycles that tournament know-how can outweigh raw talent.</p>

      <h2>History's Warning to the Favourites</h2>
      <p>One pattern is worth keeping in mind: no European team has ever won a World Cup staged in the Americas. Every edition held in North, Central or South America has been won by a South American nation. Whether 2026 finally breaks that streak — with European sides better prepared for travel and heat than their predecessors — is one of the tournament's most intriguing sub-plots, and a reason to take South American contenders especially seriously.</p>

      <h2>The X-Factor: Conditions and Format</h2>
      <p>Summer heat, humidity, altitude in Mexico City and long travel distances between host cities will test squad depth like never before. With the winners playing up to eight matches and several fixtures in air-conditioned indoor stadiums, the physical management of a squad becomes a tactical weapon in itself. The expanded field also means an extra knockout round, so the eventual champions must navigate more potential banana skins than ever. Teams that rotate intelligently and recover well may hold a decisive edge over those who rely too heavily on a small core.</p>

      <h2>Key Players to Watch</h2>
      <p>France's Kylian Mbappé enters his prime as perhaps the tournament's defining talent, but World Cups have a habit of crowning new icons. Watch for the next generation of attackers across Brazil, England and Spain, and for the breakout star from an unfancied nation — almost every recent tournament has produced one. Individual brilliance in a single knockout tie can still bend an entire World Cup, however deep the favourites' squads may be.</p>

      <h2>Our Read</h2>
      <p>The smart money still sits with the established powers — Argentina, France and Brazil — but the combination of an extra round, brutal conditions and a host nation with home advantage makes 2026 unusually open. If a surprise package reaches the latter stages, few should be shocked.</p>

      <h2>Looking Back: What This Preview Got Right and Wrong</h2>
      <p>The semi-finalists were all from our list of favourites: Spain, Argentina, France and England. Spain beat France 2–0 in their semi-final, and Argentina beat England 2–1. There was no real surprise package in the last four.</p>
      <p>We were wrong about the order. We put Spain in the second tier, behind Argentina, France and Brazil. They went on to win the trophy and conceded only one goal in eight matches, according to CBS News' report on the final. Brazil did not reach the semi-finals.</p>
      <p>The history section above aged worst. Spain became the first European team to win a World Cup played in the Americas. The streak we called a "historical edge for South American contenders" ended in the final, against a South American side.</p>
      <p>The point about squad depth held up. Spain's winner in the final came from Ferran Torres, who started on the bench and came on in the 62nd minute.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who won the 2026 World Cup?</h3>
      <p>Spain, who beat Argentina 1–0 after extra time in the final on 19 July 2026. It was their second title, after 2010.</p>
      <h3>Who were the favourites before the tournament?</h3>
      <p>Defending champions Argentina, along with France, Brazil, Spain, England and Germany.</p>
      <h3>Has a European team ever won a World Cup in the Americas?</h3>
      <p>Yes, but only once. Spain did it in 2026. Before that, every World Cup held in the Americas had been won by a South American nation.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>All four semi-finalists (Spain, Argentina, France and England) came from the pre-tournament list of favourites.</li>
        <li>Spain, ranked here behind Argentina, France and Brazil, won the trophy.</li>
        <li>Spain's win ended the run of South American champions at World Cups held in the Americas.</li>
        <li>Squad depth mattered: the winning goal in the final came from a substitute.</li>
      </ul>
    `,
  },
  {
    id: 'wc-2026-host-cities',
    sources: [
      {
        publisher: 'FIFA',
        title: 'FIFA World Cup 2026: hosts, cities and dates',
        url: 'https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/fifa-world-cup-2026-hosts-cities-dates-usa-mexico-canada',
        note: 'Official host-city and venue list',
      },
      {
        publisher: 'FIFA',
        title: 'FIFA World Cup 2026 match schedule, fixtures and stadiums',
        url: 'https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/match-schedule-fixtures-results-teams-stadiums',
        note: 'Official schedule, dates and kick-off times',
      },
    ],
    title: 'World Cup 2026 Host Cities: All 16 Venues Across the USA, Canada and Mexico',
    category: 'football',
    categoryLabel: 'World Cup',
    authorId: 'elvis',
    publishedAt: '2026-06-09T09:00:00Z',
    isWorldCup: true,
    tags: ['World Cup', 'Host Cities', 'Venues', 'USA', 'Canada', 'Mexico'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Estadio_Azteca1706_Intp1.jpg/1280px-Estadio_Azteca1706_Intp1.jpg',
    imageAlt: 'Estadio Azteca in Mexico City, a 2026 World Cup host venue',
    imageCredit: 'Photo: Carlos Valenzuela / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'The 2026 World Cup is spread across 16 host cities in three countries — 11 in the USA, three in Mexico and two in Canada. Here is the full list.',
    body: `
      <p>The 2026 FIFA World Cup will be played across <strong>16 host cities</strong> in three countries — the United States, Mexico and Canada — making it the most geographically sprawling World Cup ever staged. From Vancouver in the north-west to Miami in the south-east, here is the complete guide to where the action happens.</p>
      <h2>United States (11 Cities)</h2>
      <ul>
        <li><strong>New York / New Jersey</strong> — MetLife Stadium, which hosts the final on 19 July 2026.</li>
        <li><strong>Los Angeles</strong> — SoFi Stadium, Inglewood, one of the most advanced venues in world sport.</li>
        <li><strong>Dallas</strong> — AT&amp;T Stadium, Arlington, expected to host a large share of knockout games.</li>
        <li><strong>San Francisco Bay Area</strong> — Levi's Stadium, Santa Clara.</li>
        <li><strong>Miami</strong> — Hard Rock Stadium.</li>
        <li><strong>Atlanta</strong> — Mercedes-Benz Stadium, a climate-controlled indoor arena.</li>
        <li><strong>Seattle</strong> — Lumen Field.</li>
        <li><strong>Philadelphia</strong> — Lincoln Financial Field.</li>
        <li><strong>Houston</strong> — NRG Stadium.</li>
        <li><strong>Kansas City</strong> — Arrowhead Stadium, famed for its atmosphere.</li>
        <li><strong>Boston</strong> — Gillette Stadium, Foxborough.</li>
      </ul>
      <h2>Mexico (3 Cities)</h2>
      <ul>
        <li><strong>Mexico City</strong> — Estadio Azteca, which stages the opening match and becomes the first stadium to host games at three different World Cups (1970, 1986, 2026).</li>
        <li><strong>Guadalajara</strong> — Estadio Akron.</li>
        <li><strong>Monterrey</strong> — Estadio BBVA.</li>
      </ul>
      <h2>Canada (2 Cities)</h2>
      <ul>
        <li><strong>Toronto</strong> — BMO Field.</li>
        <li><strong>Vancouver</strong> — BC Place.</li>
      </ul>
      <h2>The Showpiece Venues</h2>
      <p>Two stadiums carry special significance. The <strong>Estadio Azteca</strong> in Mexico City hosts the opening match, extending a World Cup legacy that already includes the 1970 and 1986 finals — making it the first venue to feature at three separate tournaments. The <strong>final</strong> itself will be played at <strong>MetLife Stadium</strong> in the New York/New Jersey area on 19 July 2026, a venue chosen partly for its enormous capacity and its position in the largest media market in the United States.</p>

      <h2>Three Regional Clusters</h2>
      <p>To make sense of the sprawl, it helps to think of the venues in three broad regions. The <strong>Western cluster</strong> — Los Angeles, the Bay Area, Seattle, Vancouver, Guadalajara — pairs Pacific-coast cities with northern Mexico. The <strong>Central cluster</strong> — Dallas, Houston, Kansas City, Atlanta, Mexico City, Monterrey — sits in the warmer interior. The <strong>Eastern cluster</strong> — New York/New Jersey, Philadelphia, Boston, Miami, Toronto — runs up the Atlantic seaboard. Organisers have leaned on this geography to keep group-stage travel manageable, with teams generally based in and around one region before the knockout rounds scatter them more widely.</p>

      <h2>Heat, Altitude and Indoor Roofs</h2>
      <p>Climate is the single biggest variable. June and July can bring fierce heat and humidity to southern venues like Dallas, Houston, Atlanta and Miami, while Mexico City adds the challenge of high altitude. This is why the roofed, air-conditioned stadiums — Atlanta's Mercedes-Benz Stadium, Dallas's AT&amp;T Stadium, Houston's NRG Stadium and Los Angeles's SoFi Stadium — are so valuable: they offer controlled conditions for the hottest afternoon kick-offs, and several are strong candidates for high-profile knockout fixtures as a result. Northern venues such as Vancouver, Seattle and Toronto, by contrast, should offer cooler, more temperate conditions.</p>

      <h2>A Logistical Challenge Unlike Any Before</h2>
      <p>With venues separated by thousands of kilometres and multiple time zones, the 2026 World Cup asks more of squads logistically than any in history. A deep run can mean repeated long-haul flights, shifting climates and disrupted recovery. Travel planning, acclimatisation and squad rotation move from background concerns to genuine competitive factors — and the nations that manage them best may gain an edge as meaningful as any tactical tweak.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>How many host cities are there in 2026?</h3>
      <p>16 — eleven in the USA, three in Mexico and two in Canada.</p>
      <h3>Which stadium hosts the 2026 World Cup final?</h3>
      <p>MetLife Stadium in the New York/New Jersey area, on 19 July 2026.</p>
      <h3>Where is the opening match?</h3>
      <p>The Estadio Azteca in Mexico City, which becomes the first stadium to host matches at three different World Cups.</p>
      <h3>Which stadiums have roofs or air conditioning?</h3>
      <p>Venues including Atlanta, Dallas, Houston and Los Angeles offer enclosed or climate-controlled environments, valuable for the hottest fixtures.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>16 cities across three nations — the largest World Cup footprint ever staged.</li>
        <li>Estadio Azteca opens the tournament; MetLife Stadium hosts the final.</li>
        <li>Venues split into western, central and eastern clusters to limit group-stage travel.</li>
        <li>Heat, altitude and continental distances make conditions and logistics decisive for every squad.</li>
      </ul>
    `,
  },
  {
    id: 'wc-2026-key-dates',
    sources: [
      {
        publisher: 'FIFA',
        title: 'FIFA World Cup 2026 match schedule, fixtures and stadiums',
        url: 'https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/match-schedule-fixtures-results-teams-stadiums',
        note: 'Official schedule, dates and kick-off times',
      },
      {
        publisher: 'FIFA',
        title: 'How the FIFA World Cup 26 will work with 48 teams',
        url: 'https://www.fifa.com/en/articles/article-fifa-world-cup-2026-mexico-canada-usa-new-format-tournament-football-soccer',
        note: 'Official explanation of the 48-team format and round of 32',
      },
      {
        publisher: 'CBS News',
        title: 'Spain wins 2026 FIFA World Cup with grueling 1-0 victory over Argentina',
        url: 'https://www.cbsnews.com/news/2026-fifa-world-cup-final-spain-argentina-sunday/',
        note: 'Report on the final, 19 July 2026',
      },
      {
        publisher: 'theScore',
        title: 'England defeats France in 10-goal World Cup thriller to claim 3rd place',
        url: 'https://www.thescore.com/news/3567778',
        note: 'Third-place play-off report, 18 July 2026',
      },
    ],
    title: 'World Cup 2026 Key Dates: Opening Match, Group Stage and the Final',
    category: 'football',
    categoryLabel: 'World Cup',
    authorId: 'elvis',
    publishedAt: '2026-06-10T09:00:00Z',
    updatedAt: '2026-10-18T09:00:00Z',
    isWorldCup: true,
    tags: ['World Cup', 'Schedule', 'Fixtures', 'Dates'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Azteca_Stadium_-_panoramio.jpg/1280px-Azteca_Stadium_-_panoramio.jpg',
    imageAlt: 'Estadio Azteca, venue of the 2026 World Cup opening match',
    imageCredit: 'Photo: O. Ramirez D. / CC BY-SA 3.0 via Wikimedia Commons',
    summary:
      'From the Estadio Azteca opener to the MetLife final, here are the dates that shape the 2026 World Cup calendar.',
    body: `
      <p>The 2026 World Cup is the longest and largest in the tournament's history: 48 teams, 104 matches and 39 days of football, running from 11 June to 19 July across the United States, Canada and Mexico. With so many more games than the 64 played in 2022, the calendar is denser and the rhythm different from any World Cup before it. Here is how the schedule breaks down — and what each phase actually means for the teams and for fans planning their viewing.</p>

      <h2>Opening Match — 11 June</h2>
      <p>The tournament kicks off at the iconic Estadio Azteca in Mexico City. The choice is deliberate and symbolic: the Azteca becomes the first stadium ever to host matches at three different World Cups, having staged the 1970 and 1986 finals — including Pelé's Brazil masterclass and Diego Maradona's "Hand of God" quarter-final. Opening at altitude in Mexico City, where the thin air notoriously saps stamina, also sets an early test of conditioning that recurs as a theme throughout this tournament.</p>

      <h2>Group Stage — 11 to 27 June</h2>
      <p>All 48 teams play their three group matches across the opening fortnight. The 12 groups of four feed into a new knockout round, with the top two from each group plus the eight best third-placed teams advancing to a 32-team bracket. Expect a relentless schedule in this window — multiple matches every day, often in overlapping time slots across three time zones — as organisers fit 72 group games into just over two weeks. For neutrals, the final round of group fixtures (kicked off simultaneously within each group to prevent collusion) is traditionally the most dramatic stretch of any World Cup.</p>

      <h2>The Knockout Rounds</h2>
      <p>From the round of 32 onwards, every match is single-elimination — win or go home, with extra time and penalties settling draws. The approximate timeline runs as follows:</p>
      <ul>
        <li><strong>Round of 32</strong> — late June into early July. A brand-new stage created by the 48-team format, and the first true knockout test.</li>
        <li><strong>Round of 16</strong> — early July, narrowing the field to the last eight.</li>
        <li><strong>Quarter-finals</strong> — around 9 to 11 July.</li>
        <li><strong>Semi-finals</strong> — around 14 and 15 July.</li>
        <li><strong>Third-place play-off</strong> — 18 July.</li>
        <li><strong>Final</strong> — 19 July at MetLife Stadium, New York / New Jersey.</li>
      </ul>
      <p>One subtlety worth noting: as the rounds progress, the gaps between matches lengthen, giving the surviving teams more recovery time but also longer to stew on the pressure. The deeper a team goes, the more rest it earns — a reward that can matter enormously in the summer heat.</p>

      <h2>How the Final Week Played Out</h2>
      <p>The schedule above held. These are the results of the last four matches:</p>
      <ul>
        <li><strong>Semi-final, 14 July</strong>: France 0–2 Spain.</li>
        <li><strong>Semi-final, 15 July</strong>: England 1–2 Argentina.</li>
        <li><strong>Third-place play-off, 18 July</strong>: England 6–4 France, at Hard Rock Stadium, Miami Gardens. Bukayo Saka scored a hat-trick. It was the first time England had won a third-place play-off.</li>
        <li><strong>Final, 19 July</strong>: Spain 1–0 Argentina after extra time, at MetLife Stadium. Ferran Torres scored in the 106th minute. Argentina played extra time with ten men after Enzo Fernández was sent off for a second yellow card in stoppage time.</li>
      </ul>

      <h2>Why This Calendar Is Different</h2>
      <p>The headline change is volume. A team that reaches the final will play <strong>up to eight matches</strong> — one more than the seven required in the 32-team era. Combined with long-haul travel between host cities spread across a continent and temperatures that can climb sharply in June and July, the physical demand on squads is unprecedented. This is why several venues with air-conditioned, roofed stadiums are likely to be favoured for the hottest afternoon kick-offs, and why squad depth and rotation may decide the tournament as much as raw quality.</p>

      <h2>A Note for Fans and Viewers</h2>
      <p>Because matches are spread across North American time zones — from Eastern Time on the US east coast to Pacific Time on the west and in Vancouver — kick-off times will vary widely depending on where each game is staged. International viewers should check the local time of the specific venue rather than assuming a single "World Cup time". The group stage offers the most football per day; the knockout rounds spread out into marquee single fixtures.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>When does the 2026 World Cup start and finish?</h3>
      <p>It runs from 11 June 2026 (opening match at the Estadio Azteca) to the final on 19 July 2026 at MetLife Stadium.</p>
      <h3>How many matches are there in total?</h3>
      <p>104 — up from 64 in 2022 — because of the expansion to 48 teams and the added round of 32.</p>
      <h3>How many games will the winners play?</h3>
      <p>Eight, one more than in the previous 32-team format. Spain played eight matches on the way to the title.</p>
      <h3>Who won the 2026 World Cup final?</h3>
      <p>Spain beat Argentina 1–0 after extra time at MetLife Stadium on 19 July 2026.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>The tournament spans 39 days, 11 June to 19 July, with 104 matches — the biggest World Cup ever.</li>
        <li>Spain won the final 1–0 after extra time against Argentina; England took third place.</li>
        <li>The Estadio Azteca opens proceedings; MetLife Stadium hosts the final.</li>
        <li>An extra knockout round and continental travel make scheduling, rest and squad depth decisive.</li>
      </ul>`,
  },
  {
    id: 'wc-winners-history',
    sources: [
      {
        publisher: 'FIFA',
        title: 'How the FIFA World Cup 26 will work with 48 teams',
        url: 'https://www.fifa.com/en/articles/article-fifa-world-cup-2026-mexico-canada-usa-new-format-tournament-football-soccer',
        note: 'Official explanation of the 48-team format and round of 32',
      },
      {
        publisher: 'CBS News',
        title: 'Spain wins 2026 FIFA World Cup with grueling 1-0 victory over Argentina',
        url: 'https://www.cbsnews.com/news/2026-fifa-world-cup-final-spain-argentina-sunday/',
        note: 'Report on the 2026 final',
      },
    ],
    // Slug pinned to the original URL: the title now runs to 2026.
    slug: 'every-world-cup-winner-a-complete-history-from-1930-to-2022',
    title: 'Every World Cup Winner: A Complete History from 1930 to 2026',
    category: 'football',
    categoryLabel: 'World Cup',
    authorId: 'elvis',
    publishedAt: '2026-06-07T09:00:00Z',
    updatedAt: '2026-10-18T09:00:00Z',
    isWorldCup: true,
    tags: ['World Cup', 'History', 'Records', 'Brazil', 'Argentina'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/FIFA_World_Cup_Trophy_%28Ank_Kumar%2C_Infosys_Limited%29_02.jpg/1280px-FIFA_World_Cup_Trophy_%28Ank_Kumar%2C_Infosys_Limited%29_02.jpg',
    imageAlt: 'The FIFA World Cup trophy, football’s greatest prize',
    imageCredit: 'Photo: Ank Kumar / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'Eight nations have lifted the trophy across 23 tournaments, with Spain adding a second star in 2026. Here is the full roll of World Cup champions and the records that define them.',
    body: `
      <p>Since the first tournament in Uruguay in 1930, only <strong>eight nations</strong> have lifted the FIFA World Cup across 23 editions. It is one of sport's most exclusive clubs — and a reminder of how hard the trophy is to win. Here is the complete history of the champions, the eras that shaped the competition, and the records that define it. <em>Updated 18 October 2026 to include Spain's win at the 2026 tournament.</em></p>

      <h2>The Complete Roll of Champions</h2>
      <ul>
        <li><strong>Brazil — 5</strong> (1958, 1962, 1970, 1994, 2002)</li>
        <li><strong>Germany — 4</strong> (1954, 1974, 1990, 2014)</li>
        <li><strong>Italy — 4</strong> (1934, 1938, 1982, 2006)</li>
        <li><strong>Argentina — 3</strong> (1978, 1986, 2022)</li>
        <li><strong>France — 2</strong> (1998, 2018)</li>
        <li><strong>Uruguay — 2</strong> (1930, 1950)</li>
        <li><strong>Spain — 2</strong> (2010, 2026)</li>
        <li><strong>England — 1</strong> (1966)</li>
      </ul>

      <h2>The Early Years (1930–1950)</h2>
      <p>Uruguay won the inaugural 1930 tournament on home soil, fitting for the reigning Olympic champions of the era. Italy then dominated the 1930s with back-to-back titles in 1934 and 1938, becoming the first nation to retain the trophy. After a 12-year gap forced by the Second World War, Uruguay returned to win again in 1950 with the famous "Maracanazo" — silencing a packed Maracanã by beating host Brazil in the decisive match, still regarded as one of football's greatest upsets.</p>

      <h2>The Brazilian Golden Age (1958–1970)</h2>
      <p>Brazil's emergence defined the next era. Inspired by a teenage Pelé, they won in 1958 and 1962, then produced what many consider the greatest team ever to lift the trophy in 1970 — a side of Pelé, Jairzinho, Tostão and Carlos Alberto whose flowing football set the standard for generations. That 1970 triumph let Brazil keep the original Jules Rimet Trophy permanently.</p>

      <h2>European Powers and the Modern Game (1974–2002)</h2>
      <p>West Germany (1974, 1990) and Italy (1982) built dynasties of their own through tactical discipline and tournament savvy, while Argentina announced themselves with home glory in 1978 and Diego Maradona's near-single-handed 1986 triumph. Brazil rejoined the summit in 1994 and 2002, the latter powered by the original Ronaldo, taking them clear at the top of the all-time list with five stars.</p>

      <h2>The European Streak — and Argentina's Answer (2006–2022)</h2>
      <p>The 21st century opened with a remarkable run of four consecutive European champions: Italy (2006), Spain (2010), Germany (2014) and France (2018). Spain's win was historic — their first-ever title, built on the tiki-taka era of Barcelona and the national side. Then, in 2022, Argentina ended the European run by beating France on penalties after a 3–3 classic in Qatar, delivering Lionel Messi the one prize that had eluded him and arguably settling his place among the immortals.</p>

      <h2>Spain's Second Star (2026)</h2>
      <p>The first 48-team World Cup ended with Spain beating Argentina 1–0 after extra time at MetLife Stadium in New Jersey on 19 July 2026. Ferran Torres scored the only goal in the 106th minute. Argentina missed the chance to become the first team to retain the trophy since Brazil in 1958 and 1962. Spain's win broke a long-standing pattern: before 2026, every World Cup held in the Americas had been won by a South American team.</p>

      <h2>Records to Know</h2>
      <ul>
        <li>Brazil are the only nation to appear at every World Cup finals tournament.</li>
        <li>Only eight different countries have ever won; just four of them have won more than twice.</li>
        <li>Every champion to date has come from either Europe or South America.</li>
        <li>No host nation has won since France in 1998.</li>
        <li>Spain are the only European side to win a World Cup held in the Americas (2026).</li>
      </ul>

      <h2>Can a Ninth Nation Break Through?</h2>
      <p>For decades the list barely changed, but the gap between the elite and the rest has narrowed. Croatia have reached two of the last three finals or semi-finals; Morocco became the first African and Arab nation to reach a semi-final in 2022. The first 48-team edition in 2026 did not produce a new name, though: all four semi-finalists (Spain, Argentina, France and England) were former champions. The next chance for a ninth winner is 2030.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who has won the most World Cups?</h3>
      <p>Brazil, with five titles (1958, 1962, 1970, 1994, 2002).</p>
      <h3>Who are the current World Cup holders?</h3>
      <p>Spain, who won in 2026, their second title after 2010.</p>
      <h3>How many different countries have won the World Cup?</h3>
      <p>Eight: Brazil, Germany, Italy, Argentina, France, Uruguay, Spain and England.</p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Just eight nations have ever won the World Cup; Brazil lead with five.</li>
        <li>Europe and South America have shared every title in history.</li>
        <li>Spain won in 2026, becoming the first European team to win a World Cup in the Americas.</li>
        <li>The 48-team format has not yet produced a ninth champion.</li>
      </ul>
    `,
  },
  {
    id: 'home-article-3-stroll',
    // Slug pinned: the headline was rewritten for originality after it was
    // found to duplicate the wording used by another outlet, but the URL predates
    // and is already indexed.
    slug: 'aston-martin-confirm-stroll-to-return-to-action-for-canadian-grand-prix',
    sources: [
      {
        publisher: 'Formula 1',
        title: 'Stroll back for his home race: the wrist injury that kept him out, and what it cost Aston Martin',
        url: 'https://www.formula1.com/en/latest/article/breaking-aston-martin-confirm-stroll-to-return-to-action-for-canadian-grand.58p4Kb3cKx2zqzdosniCUX',
        note: 'Official confirmation of Stroll\'s return',
      },
      {
        publisher: 'Aston Martin Aramco F1 Team',
        title: 'Talking Points: Lance Stroll on returning to the cockpit for his home Grand Prix',
        url: 'https://www.astonmartinf1.com/en-GB/news/feature/talking-points-lance-stroll-canadian-grand-prix',
        note: 'The team\'s own account, in Stroll\'s words',
      },
      {
        publisher: 'The Race',
        title: 'Stroll to return at Canadian GP after Paul Ricard test and surgery',
        url: 'https://www.the-race.com/formula-1/stroll-to-return-canadian-gp-after-paul-ricard-test-and-surgery/',
        note: 'Background on the procedure and the private test',
      },
    ],
    title: 'Aston Martin confirm Stroll to return to action for Canadian Grand Prix',
    category: 'sports',
    categoryLabel: 'Formula 1',
    authorId: 'elvis',
    publishedAt: '2025-06-11T09:00:00Z',
    tags: ['Formula 1', 'Aston Martin'],
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/2025_Japan_GP_-_Aston_Martin_-_Fernando_Alonso_-_FP1.jpg/1280px-2025_Japan_GP_-_Aston_Martin_-_Fernando_Alonso_-_FP1.jpg',
    imageAlt: 'An Aston Martin AMR25 on track during practice at the 2025 Japanese Grand Prix',
    imageCredit: 'Photo by Liauzh via Wikimedia Commons (CC BY-SA 4.0)',
    body: `
<p>Aston Martin confirmed that Lance Stroll would return to the cockpit for the Canadian Grand Prix, following his withdrawal from the previous round in Spain. For the Canadian driver, a comeback at his home race in Montreal carried obvious emotional significance — and it drew a line under a difficult few weeks dealing with a recurring hand and wrist problem.</p>
<h2>Why Stroll Sat Out</h2>
<p>The Silverstone-based team announced that Stroll had missed the Spanish round after undergoing a medical procedure, having experienced pain in his hand and wrist. The discomfort was linked to an earlier procedure he underwent in 2023, when he suffered wrist and hand injuries in a cycling accident shortly before the start of that season and raced through significant pain in its opening rounds.</p>
<p>Rather than risk aggravating the issue, the team opted for caution, allowing Stroll time to recover properly before returning to competition.</p>
<h2>A Home Return in Montreal</h2>
<p>After the latest procedure, Stroll was cleared to drive the AMR25 again in front of his home crowd. The Canadian Grand Prix, held on the Circuit Gilles Villeneuve on the Île Notre-Dame in Montreal, is one of the most atmospheric events on the calendar and a special occasion for any Canadian driver.</p>
<p>Stroll made clear how much racing on home soil meant to him:</p>
<blockquote>"I am excited to get back behind the wheel with the team for my home Grand Prix this weekend. I was always going to fight hard to be ready to race in front of the Montreal crowd." — Lance Stroll</blockquote>
<h2>Aston Martin's Bigger Picture</h2>
<p>The return came during a transitional phase for Aston Martin. The team has been steadily building its infrastructure — a new factory and wind tunnel at Silverstone — as part of a long-term ambition to challenge at the front of the grid. With a high-profile technical recruitment drive and major regulation changes on the horizon, the project is geared towards the future as much as the present.</p>
<p>For Stroll, whose family has been central to Aston Martin's Formula 1 involvement, staying fit and in the car is an important part of that continuity as the team develops.</p>
<h2>The Challenge of Racing Injured</h2>
<p>Stroll's situation was a reminder of the physical demands of Formula 1. Drivers endure sustained high g-forces through corners and under braking, placing heavy strain on the neck, arms and hands over a race distance. Competing with a hand or wrist problem is especially punishing given how much load passes through the steering and the controls, which is why the team and driver prioritised a full recovery before his return.</p>
<h2>Frequently Asked Questions</h2>
<h3>Why did Lance Stroll miss the Spanish Grand Prix?</h3>
<p>He sat out after a medical procedure to address pain in his hand and wrist, an issue connected to an earlier 2023 procedure.</p>
<h3>Where is the Canadian Grand Prix held?</h3>
<p>At the Circuit Gilles Villeneuve in Montreal, Stroll's home race.</p>
<h3>What car does Stroll drive?</h3>
<p>He races the Aston Martin AMR25 for the Silverstone-based team.</p>
<h2>Key Takeaways</h2>
<ul>
<li>Lance Stroll returned for the Canadian Grand Prix after missing the previous race in Spain.</li>
<li>His absence followed a procedure for hand and wrist pain linked to a 2023 injury.</li>
<li>The comeback came at his home race in Montreal, a special occasion for the Canadian.</li>
<li>Aston Martin continue to build towards a longer-term challenge at the front of the grid.</li>
</ul>
      `,
    secondaryBody: `
      <p>"I am excited to get back behind the wheel with the team for my home Grand Prix this weekend," Stroll said. "I was always going to fight hard to be ready to race in front of the Montreal crowd."</p>`,
  },
  {
    id: 'onic-id-champion',
    sources: [
      {
        publisher: 'Moonton',
        title: 'ONIC Crowned MPL ID Season 15 Champions',
        url: 'https://en.moonton.com/news/212.html',
        note: 'The game developer\'s official announcement',
      },
    ],
    title: 'ONIC Wins MPL ID Season 15 After Epic 4–3 Showdown',
    category: 'esports',
    categoryLabel: 'MLBB',
    authorId: 'elvis',
    publishedAt: '2025-06-15T22:58:00Z',
    isFeatured: true,
    isTrending: true,
    tags: ['Esports', 'MLBB', 'MPL'],
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/2026_Esports_World_Cup_-_Mobile_Legends_competition.jpg/1280px-2026_Esports_World_Cup_-_Mobile_Legends_competition.jpg',
    imageAlt: 'A Mobile Legends: Bang Bang competition stage at the 2026 Esports World Cup',
    imageCredit: 'Photo by PeaceSeekers via Wikimedia Commons (CC0 public domain)',
    summary:
      'ONIC defeats RRQ in a dramatic Best of 7 final to claim the MPL ID S15 crown and head to MSC 2025.',
    body: `
<p>In one of the most intense grand finals in its history, <strong>ONIC Esports</strong> defeated <strong>RRQ Hoshi</strong> by a narrow <strong>4–3</strong> scoreline to be crowned champions of MPL Indonesia Season 15. The best-of-seven epic between the country's two biggest <em>Mobile Legends: Bang Bang</em> organisations delivered exactly the drama the occasion demanded, and ended with ONIC once again lifting the trophy.</p>
<h2>What Is the MPL?</h2>
<p>The Mobile Legends Professional League (MPL) is the top tier of competitive <em>Mobile Legends: Bang Bang</em>, one of the most popular mobile games in Southeast Asia. The Indonesian division, MPL ID, is widely regarded as the strongest and most fiercely contested region in the world, packing huge live crowds and a passionate online audience. Winning it is a landmark achievement in the mobile esports scene.</p>
<h2>A Grand Final for the Ages</h2>
<p>The series was a rollercoaster of momentum swings. Neither side could pull decisively clear, and the lead changed hands repeatedly as the best-of-seven format stretched all the way to a deciding seventh game. In that final map, ONIC executed a composed, disciplined strategy to close out the title, holding their nerve when it mattered most.</p>
<p>Star players Kairi and Butsss were pivotal throughout, combining individual brilliance with the kind of coordinated team play that has become ONIC's hallmark. Their performances in the clutch moments proved the difference in a final that could have gone either way.</p>
<h2>A Storied Rivalry</h2>
<p>ONIC against RRQ is the defining rivalry of Indonesian Mobile Legends — two heavyweight organisations with large, devoted fan bases who consistently meet at the business end of tournaments. A grand final between them guarantees a spectacle, and this Season 15 decider added another memorable chapter to a rivalry that helps drive the popularity of the entire league.</p>
<h2>MSC and the Esports World Cup Await</h2>
<p>With the title secured, ONIC turn their attention to international competition. As champions they head into the Mid-Season Cup (MSC) with momentum, and alongside runners-up RRQ Hoshi they will represent Indonesia on the global stage. The event forms part of the wider Esports World Cup in Riyadh, Saudi Arabia — the ambitious multi-title festival that has become one of the richest and most prestigious events in competitive gaming.</p>
<p>For ONIC, the challenge now is to translate domestic dominance into international silverware against the best teams from other regions — a step that would further cement their status as one of the premier organisations in the game.</p>
<h2>What Mobile Legends and the MPL Represent</h2>
<p>Mobile Legends: Bang Bang is a five-versus-five multiplayer online battle arena (MOBA) built for smartphones, in which two teams battle to destroy each other's base. Its accessibility — a full competitive experience on a device almost everyone already owns — has made it one of the most played titles in Southeast Asia and a genuine cultural phenomenon in countries such as Indonesia and the Philippines. The MPL is the professional structure built on top of that popularity, giving the best teams a league season, playoffs and a grand final that fills arenas and draws a huge online audience.</p>
<h2>Why the ONIC–RRQ Rivalry Matters</h2>
<p>Great sporting rivalries drive interest far beyond a single match, and ONIC against RRQ has become exactly that for Indonesian Mobile Legends. Two of the country's most successful and heavily supported organisations, they consistently set the standard others chase, and their meetings carry an intensity that raises the profile of the entire league. Rivalries like this help sustain year-round engagement, attract sponsors and give younger teams a benchmark to aim for — all of which strengthens the competitive ecosystem around the game.</p>
<h2>The Road to International Competition</h2>
<p>Domestic success is only part of the story. Winning a national league earns a place at regional and international events, where champions from different countries meet to decide who is truly the best. That step up is a significant test: styles, drafts and strategies vary from region to region, and teams that dominate at home do not always translate that form onto the international stage. For a champion side, the ambition is to prove that domestic supremacy can become global silverware — the achievement that defines the very best organisations in the sport.</p>
<h2>Frequently Asked Questions</h2>
<h3>Who won MPL Indonesia Season 15?</h3>
<p>ONIC Esports, who beat RRQ Hoshi 4–3 in the grand final.</p>
<h3>What game is the MPL played on?</h3>
<p>Mobile Legends: Bang Bang, a hugely popular mobile MOBA, especially across Southeast Asia.</p>
<h3>What comes next for ONIC?</h3>
<p>They advance to international competition at the Mid-Season Cup, held as part of the Esports World Cup in Riyadh.</p>
<h2>Key Takeaways</h2>
<ul>
<li>ONIC Esports beat RRQ Hoshi 4–3 in a seven-game thriller to win MPL ID Season 15.</li>
<li>MPL Indonesia is regarded as the strongest Mobile Legends region in the world.</li>
<li>Star players Kairi and Butsss led ONIC in the decisive moments.</li>
<li>ONIC and RRQ now represent Indonesia at the MSC, part of the Esports World Cup.</li>
</ul>
      `,
    secondaryBody: `
      <h2>MSC 2025 Bound</h2>
      <p>With this victory, ONIC Esports heads into MSC 2025 in Riyadh with momentum. Alongside runner-up RRQ Hoshi, they will represent Indonesia at the prestigious global tournament as part of the Esports World Cup.</p>`,
  },
  {
    id: 'feature-womens-football',
    sources: [
      {
        publisher: 'FIFA',
        title: 'How the FIFA World Cup 26 will work with 48 teams',
        url: 'https://www.fifa.com/en/articles/article-fifa-world-cup-2026-mexico-canada-usa-new-format-tournament-football-soccer',
        note: 'Official explanation of the 48-team format and round of 32',
      },
    ],
    title: 'The Rise of Women’s Football: Why the Women’s Game Is Booming',
    category: 'football',
    categoryLabel: 'Football',
    authorId: 'elvis',
    publishedAt: '2026-06-06T09:00:00Z',
    isTrending: true,
    tags: ['Football', 'Women’s Football', 'Analysis'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Air_Force_Women%27s_Soccer_vs_Siena_%2848629694273%29.jpg/1280px-Air_Force_Women%27s_Soccer_vs_Siena_%2848629694273%29.jpg',
    imageAlt: 'A women’s football match in progress',
    imageCredit: 'Photo: U.S. Air Force (public domain)',
    summary:
      'Record crowds, soaring TV deals and packed stadiums — women’s football has moved from the margins to the mainstream. Here’s what’s driving the surge.',
    body: `
      <p>Women's football is enjoying the fastest growth of any team sport in the world. What was once a niche pursuit now fills major stadiums, commands prime-time broadcast slots and attracts serious commercial investment. Several forces are powering that rise.</p>
      <h2>Record Attendances</h2>
      <p>Domestic and international fixtures have repeatedly broken attendance records in recent seasons, with showpiece matches drawing crowds that rival the men's game. Clubs increasingly stage women's fixtures in their main stadiums rather than smaller training grounds, signalling genuine confidence in demand — and creating the kind of atmosphere that draws new fans back.</p>
      <h2>Investment and Broadcasting</h2>
      <p>Broadcasters and sponsors have followed the audience. Standalone media-rights deals for women's competitions, dedicated streaming coverage and major brand partnerships have created sustainable revenue streams that simply did not exist a decade ago. That money is reinvested into clubs, wages and facilities.</p>
      <h2>Grassroots and Visibility</h2>
      <p>Greater visibility creates a virtuous cycle: more young players take up the game, federations invest in academies, and the talent pool deepens. Major tournaments now reach huge global audiences, inspiring the next generation in a way that was impossible when the women's game was rarely televised.</p>
      <h2>Stars and Role Models</h2>
      <p>Today's leading players have the platform and recognition long enjoyed by their male counterparts — household names with their own sponsorships, fan followings and influence on and off the pitch. Their visibility helps normalise the women's game as elite sport, not a novelty.</p>
      <h2>Challenges That Remain</h2>
      <p>The growth is real but uneven. Pay, facilities and professional contracts still lag in many leagues, and not every market has caught up with the leaders. Sustaining momentum means closing those gaps, not just celebrating record nights.</p>
      <h2>What Comes Next</h2>
      <p>The trajectory is unmistakable: bigger crowds, better pay and deeper talent pools. Women's football is no longer the future of the sport — it is firmly part of its present, and the smart money expects the rise to continue.</p>
            <h2>A Game With a Longer History Than Many Realise</h2>
      <p>The women's game is not a recent invention. Women played organised football more than a century ago, and during some periods matches drew very large crowds. That early momentum was cut short when a number of national associations discouraged or effectively barred women from playing at their members' grounds, a setback that held the game back for decades. In England, for example, such a restriction stood for around half a century before being lifted in the early 1970s. Understanding this history matters, because much of today's growth is better seen as a long-delayed recovery than a sudden new phenomenon.</p>
      <h2>How Major Tournaments Drove the Breakthrough</h2>
      <p>International tournaments have been the single biggest accelerant. Well-organised World Cups and continental championships give the women's game concentrated, prime-time exposure, turning skilful players into recognisable names almost overnight. Strong runs by host and home nations in particular tend to spark waves of new interest, ticket sales and participation that outlast the tournament itself. Each successful event also strengthens the case to broadcasters and sponsors that there is a large, committed audience, which in turn encourages the investment that raises standards for the next cycle.</p>
      <h2>The Equal-Pay and Commercial Debate</h2>
      <p>As interest has grown, so has scrutiny of how players are rewarded. Campaigns around equal treatment have drawn attention to differences in prize money, pay and conditions between the men's and women's games. Supporters of change argue that fair investment is what allows the women's game to generate more revenue in the first place, rather than something that can only follow it. Others stress that commercial income is still developing and that pay should track the money each competition brings in. The discussion is less about a single figure and more about how quickly the gap should close and who should fund it.</p>
      <h2>What Sustainable Growth Requires</h2>
      <p>Record nights and showpiece finals capture headlines, but lasting progress depends on the less glamorous foundations. That means stable professional leagues with regular fixtures, proper training facilities, medical and coaching support, and pathways that let talented young players progress without financial hardship. It also means building loyal, week-in, week-out audiences for domestic matches rather than relying on occasional tournaments alone. If those structures continue to strengthen, the current surge is far more likely to become a permanent shift than a passing moment of attention.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Why is women's football growing so fast?</h3>
      <p>A combination of greater visibility, broadcasting and sponsorship investment, bigger crowds and deeper grassroots participation.</p>
      <h3>What still holds the women's game back?</h3>
      <p>Uneven pay, facilities and professional structures across different leagues and countries.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>Record crowds and new media deals have transformed the women's game.</li>
        <li>Visibility drives a virtuous cycle of participation and talent.</li>
        <li>Closing pay and facility gaps is the next challenge.</li>
      </ul>
    `,
  },
  {
    id: 'explainer-esports-world-cup',
    sources: [
      {
        publisher: 'Riot Games',
        title: 'Why we\'re returning to the Esports World Cup',
        url: 'https://www.riotgames.com/en/news/ewc-2025',
        note: 'Publisher account of Esports World Cup participation',
      },
    ],
    title: 'What Is the Esports World Cup? Format, Games and Prize Money Explained',
    category: 'esports',
    categoryLabel: 'Esports',
    authorId: 'elvis',
    publishedAt: '2026-06-04T09:00:00Z',
    isTrending: true,
    tags: ['Esports', 'Esports World Cup', 'Guide'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/League-of-Legends-Wild-Rift_Final_Four_opening_at_eSports_Stage_20210130a.jpg/1280px-League-of-Legends-Wild-Rift_Final_Four_opening_at_eSports_Stage_20210130a.jpg',
    imageAlt: 'An esports tournament on the main stage',
    imageCredit: 'Photo: Solomon203 / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'The Esports World Cup has become the biggest event on the competitive gaming calendar. Here’s how it works, which games feature and what’s at stake.',
    body: `
      <p>The Esports World Cup (EWC) has quickly established itself as the most ambitious event in competitive gaming — a multi-week, multi-title festival held in Riyadh, Saudi Arabia, with one of the largest prize pools the industry has ever seen.</p>
      <h2>A Multi-Title Festival</h2>
      <p>Unlike most tournaments, which focus on a single game, the EWC spans many titles at once — from MOBAs like Mobile Legends and League of Legends to shooters such as Counter-Strike 2 and battle royales like PUBG and Fortnite. Dozens of the world's top organisations compete across these disciplines over several weeks.</p>
      <h2>The Club Championship</h2>
      <p>A defining feature is the Club Championship, where organisations earn points based on results across every title they enter. It rewards depth and all-round excellence, not just a single standout team — and crowns an overall champion club at the end of the event.</p>
      <h2>Prize Money</h2>
      <p>The combined prize pool runs into the tens of millions of dollars across all titles, making it one of the richest events in esports history and a major payday for the teams and players involved.</p>
      <h2>Mainstream Crossover</h2>
      <p>The EWC reflects esports' continued march into the mainstream: traditional sports stars serve as ambassadors, broadcast production rivals major sports leagues, and the scale signals long-term investment in competitive gaming as global entertainment.</p>
      <h2>Why It Matters</h2>
      <p>By bringing many games under one banner with a unifying club competition, the EWC has created a season-defining event — a place where the best organisations in the world prove their all-round strength on one giant stage.</p>
            <h2>How a Cross-Title Format Changes Club Strategy</h2>
      <p>A competition scored across many games rather than one rewards breadth, and that reshapes how organisations plan. Rather than concentrating resources on a single flagship team, clubs are encouraged to build competitive rosters across a range of titles, from MOBAs to shooters to battle royales. Investing in depth across disciplines becomes a strategic advantage, since strong finishes in several games can outweigh a single trophy. This pushes organisations to think like multi-sport clubs, managing talent, coaching and infrastructure across very different genres.</p>
      <h2>What It Means for Players and the Calendar</h2>
      <p>For players, a marquee multi-title event adds a significant fixture to an already busy year. It offers a rare stage where stars from separate gaming communities share the same venue and spotlight, and where a strong showing can raise a player's profile well beyond their usual scene. At the same time, it intensifies debate about scheduling and workload, as competitors juggle their regular league seasons with additional high-stakes tournaments.</p>
      <h2>The Debate Over Large-Scale Investment</h2>
      <p>Ambitious, heavily funded events inevitably attract scrutiny. Supporters argue that major investment brings professional production, larger prize pools and greater stability to a young industry, helping players earn a sustainable living. Sceptics question whether such spending is durable, whether it reflects the organic popularity of the games involved, and how the source of funding shapes the wider ecosystem. These conversations reflect a broader uncertainty about how esports should grow and who should pay for it.</p>
      <h2>A New Model Alongside the World Championships</h2>
      <p>Traditional esports crowns its champions through single-game world championships, each the pinnacle of its own title. A cross-title festival sits alongside those events rather than replacing them, offering a different kind of prestige built on all-round organisational strength. Its emergence reflects the ongoing <strong>professionalisation</strong> of competitive gaming, as the industry adopts the structures, calendars and commercial ambitions long familiar in traditional sport.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Where is the Esports World Cup held?</h3>
      <p>In Riyadh, Saudi Arabia.</p>
      <h3>What makes it different from other tournaments?</h3>
      <p>It spans many games at once and crowns an overall champion club via a cross-title points system.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>A multi-game festival with a huge combined prize pool.</li>
        <li>The Club Championship rewards all-round organisational strength.</li>
        <li>A sign of esports' growing mainstream scale and investment.</li>
      </ul>
    `,
  },
  {
    id: 'guide-champions-league-format',
    sources: [
      {
        publisher: 'UEFA',
        title: 'UEFA Champions League: competition format',
        url: 'https://www.uefa.com/uefachampionsleague/competition-format/',
        note: 'Official description of the league phase and qualification',
      },
    ],
    title: 'The Champions League’s New Format Explained: How the League Phase Works',
    category: 'football',
    categoryLabel: 'Football',
    authorId: 'elvis',
    publishedAt: '2026-06-02T09:00:00Z',
    tags: ['Football', 'Champions League', 'Guide'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Crowd_at_Dora_Stadium.jpg/1280px-Crowd_at_Dora_Stadium.jpg',
    imageAlt: 'A football crowd at a stadium',
    imageCredit: 'Photo: TrickyH / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'UEFA scrapped the old group stage for a single 36-team league table. Here’s how the revamped Champions League format actually works.',
    body: `
      <p>The UEFA Champions League underwent its biggest overhaul in decades, replacing the familiar eight groups of four with a single, expanded league phase. If you are catching up, here is how the new format works.</p>
      <h2>36 Teams, One Table</h2>
      <p>The competition expanded from 32 to <strong>36 teams</strong>, all placed in one combined standings table rather than separate groups. Every result now affects a single shared league, right up to the final matchday.</p>
      <h2>Eight Matches Each</h2>
      <p>Instead of playing the same three opponents home and away, every club plays <strong>eight different opponents</strong> — four at home and four away — drawn from four seeding pots. That means more variety and more marquee match-ups in the opening phase.</p>
      <h2>Who Qualifies</h2>
      <ul>
        <li>The <strong>top eight</strong> in the table advance straight to the round of 16.</li>
        <li>Teams ranked <strong>9th to 24th</strong> enter a two-legged knockout play-off for the remaining eight round-of-16 places.</li>
        <li>Teams ranked <strong>25th to 36th</strong> are eliminated from European competition entirely — with no drop into the Europa League.</li>
      </ul>
      <h2>The Knockout Phase</h2>
      <p>From the round of 16 onwards the competition follows the traditional two-legged knockout path through the quarter-finals and semi-finals to a single-match final at a neutral venue.</p>
      <h2>Why UEFA Changed It</h2>
      <p>The aim was more competitive, higher-stakes matches throughout the league phase — fewer dead rubbers and more jeopardy, with bigger clubs facing each other earlier and every point mattering in one combined table.</p>
            <h2>How the Draw and the Seeding Pots Work</h2>
      <p>Although every club sits in one table, the fixtures are not drawn completely at random. The teams are ranked and split into four seeding pots based on their standing and past performance in European competition. Each club is then drawn to face two opponents from each of the four pots, giving eight matches in total against eight different sides. Sensible restrictions apply: clubs cannot meet a side from their own country in the league phase, and there are limits on how many opponents they can face from any single nation. The result is a varied schedule that mixes stronger and weaker opponents for everyone.</p>
      <h2>One Table, and How Ties Are Broken</h2>
      <p>Results feed into a single set of standings covering all 36 clubs, with the usual three points for a win and one for a draw. Because so many teams share the table, clubs frequently finish level on points, so a clear order of tie-breakers is needed. Rather than leaning on head-to-head records as the old groups often did, the league phase separates level teams primarily by goal difference, then by goals scored, and by further measures after that. Every goal can therefore matter, since it may decide whether a club finishes inside the automatic qualification places or drops into the play-off zone.</p>
      <h2>The Swiss System and What Changed</h2>
      <p>The new design borrows from what is known as a Swiss system, an approach long used in chess and other competitions, where a large field plays a set number of rounds within one combined ranking rather than in isolated mini-leagues. Under the old format, each club played the same three opponents twice, and many groups were effectively settled early, producing dead matches with little at stake. The revamped structure aims to keep more fixtures meaningful deeper into the phase, because a club is competing against the whole field for position rather than simply edging past two rivals.</p>
      <h2>What It Means for Smaller Clubs and the Calendar</h2>
      <p>The changes cut both ways for smaller clubs. On one hand, the expanded field offers a few more places and the chance of glamour ties against Europe's biggest names. On the other, finishing in the bottom section now means elimination from European competition altogether, because the old safety net of dropping down into the secondary competition was removed for teams in the Champions League. The extra guaranteed fixtures also add to an already crowded calendar, intensifying the long-running debate about player workload and the number of matches top clubs are asked to play each season.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>How many teams are in the new Champions League?</h3>
      <p>36, up from 32, all in a single league phase.</p>
      <h3>How many games does each team play in the league phase?</h3>
      <p>Eight — against eight different opponents.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>One 36-team league replaced the old group stage.</li>
        <li>Top 8 qualify directly; 9–24 enter a play-off; 25–36 are out.</li>
        <li>The format means more big matches and fewer meaningless games.</li>
      </ul>
    `,
  },
  {
    id: 'guide-f1-points-system',
    sources: [
      {
        publisher: 'Formula 1',
        title: 'The beginner\'s guide to the F1 weekend',
        url: 'https://www.formula1.com/en/latest/article/the-beginners-guide-to-the-formula-1-weekend.5RFZzGXNhEi9AEuMXwo987',
        note: 'Official guide to practice, qualifying and the race',
      },
      {
        publisher: 'Formula 1',
        title: 'The beginner\'s guide to the F1 Sprint',
        url: 'https://www.formula1.com/en/latest/article/the-beginners-guide-to-the-f1-sprint.55yJBEiF7vYkZEwSV9lZJ9',
        note: 'Official explanation of the Sprint format and its points',
      },
      {
        publisher: 'Formula 1',
        title: 'Seven rule changes you need to know for the 2025 F1 season',
        url: 'https://www.formula1.com/en/latest/article/from-fastest-lap-to-increased-rookie-running-7-rule-changes-you-need-to-know.pgdSMDnDyv1aJUgtcKPp6',
        note: 'Source for the removal of the fastest-lap bonus point',
      },
    ],
    title: 'Formula 1 Explained: How the Championship and Points System Work',
    category: 'sports',
    categoryLabel: 'Formula 1',
    authorId: 'elvis',
    publishedAt: '2026-06-01T09:00:00Z',
    tags: ['Formula 1', 'Motorsport', 'Guide'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/EurobrunER189_RaceHistoryOnTrack_HH2011.jpg/1280px-EurobrunER189_RaceHistoryOnTrack_HH2011.jpg',
    imageAlt: 'A Formula One car on track',
    imageCredit: 'Photo: DoomWarrior / CC BY-SA 3.0 via Wikimedia Commons',
    summary:
      'Two championships, 10 points-scoring positions and sprint races — a clear beginner’s guide to how Formula 1 is scored.',
    body: `
      <p>Formula 1 can look complex from the outside, but the scoring is straightforward once you know the basics. Here is how a season is decided.</p>
      <h2>Two Championships</h2>
      <p>Every season crowns two champions: the <strong>Drivers' Championship</strong> (the individual with the most points) and the <strong>Constructors' Championship</strong> (the team whose two cars score the most points combined). Prize money and prestige flow from both, and teams prize the constructors' title as a measure of overall strength.</p>
      <h2>How Race Points Work</h2>
      <p>Points are awarded to the top 10 finishers in each Grand Prix:</p>
      <ul>
        <li>1st: 25 · 2nd: 18 · 3rd: 15 · 4th: 12 · 5th: 10</li>
        <li>6th: 8 · 7th: 6 · 8th: 4 · 9th: 2 · 10th: 1</li>
      </ul>
      <h2>Sprint Races</h2>
      <p>At selected events, a shorter <strong>Sprint</strong> race awards extra points to its top finishers, giving drivers another opportunity to score over a weekend and adding strategic variety to the calendar.</p>
      <h2>How the Title Is Decided</h2>
      <p>Points accumulate across every round of the calendar. Whoever has the most at the end of the final Grand Prix wins the championship. Consistency over a long season usually matters as much as outright race wins — finishing in the points every week can beat a mix of wins and retirements.</p>
      <h2>Teams, Cars and Strategy</h2>
      <p>Ten teams field two drivers each. Beyond raw speed, races are shaped by tyre strategy, pit-stop timing, reliability and team orders — which is why F1 is as much a strategic contest as a test of driving.</p>
            <h2>A Grand Prix Weekend, Step by Step</h2>
      <p>A standard race weekend is spread across three days and builds towards Sunday's Grand Prix. It usually begins with <strong>practice sessions</strong>, where teams fine-tune their cars, test tyres and gather data on how the track is behaving. These sessions award no points, but they are vital for setting the car up correctly for everything that follows.</p>
      <p>Next comes <strong>qualifying</strong>, which decides the starting order — the grid — for the race. Qualifying is run as a knockout in three parts: in <strong>Q1</strong> the slowest cars are eliminated, <strong>Q2</strong> removes the next group, and <strong>Q3</strong> is a final shoot-out between the fastest cars for the top grid positions. The driver who sets the quickest lap in Q3 starts the race at the front, a prized spot known as pole position.</p>
      <h2>Tyres, Pit Stops and Strategy</h2>
      <p>Much of the drama in a Grand Prix comes from tyres. Teams are supplied with tyre <strong>compounds</strong> that range from softer rubber, which is faster but wears out quickly, to harder rubber, which lasts longer but offers less outright grip. Deciding when to run each type, and when to switch to fresh ones, is at the heart of race strategy.</p>
      <p>Changing tyres requires a <strong>pit stop</strong>, where a crew swaps all four wheels in just a few seconds while the car sits still. A stop costs time, so teams must weigh the benefit of fresher, faster tyres against the seconds lost in the pit lane. Timing a stop well — or reacting cleverly to a rival's — can gain or lose a position without a single overtake on track.</p>
      <h2>Regulations and the Development Race</h2>
      <p>Formula 1 is governed by a detailed set of technical and sporting <strong>regulations</strong> that define what the cars are allowed to do. Within those rules, teams design and constantly refine their machines, which is why the fastest car at the start of a season is not always the fastest by the end. Development never stops: engineers bring upgrades throughout the year in the hope of finding an advantage.</p>
      <p>This is also why small margins matter so much. Because positions are often decided by fractions, a driver who finishes solidly at every round can quietly build a lead over a rival who mixes brilliant wins with races that end in no points at all. Over a long calendar, reliability and steady scoring frequently prove just as valuable as raw speed.</p>

      <h2>The Points Breakdown, in Full</h2>
      <p>The Grand Prix scale has been unchanged since 2010 and rewards the top ten finishers only:</p>
      <ul>
      <li><strong>1st:</strong> 25 points &middot; <strong>2nd:</strong> 18 &middot; <strong>3rd:</strong> 15</li>
      <li><strong>4th:</strong> 12 &middot; <strong>5th:</strong> 10 &middot; <strong>6th:</strong> 8</li>
      <li><strong>7th:</strong> 6 &middot; <strong>8th:</strong> 4 &middot; <strong>9th:</strong> 2 &middot; <strong>10th:</strong> 1</li>
      </ul>
      <p>Finish eleventh and you score nothing, which is why the fight for the final points-paying place is often as fierce as the one for the podium.</p>
      <p>Sprint races carry a shorter scale of their own, paying the <strong>top eight</strong> from 8 points for the winner down to a single point for eighth. A sprint weekend therefore puts a maximum of 33 points on the table for one driver rather than 25.</p>
      <p>One change worth knowing if you are reading about older seasons: from 2019 to 2024 a bonus point went to the driver who set the fastest lap, provided they finished in the top ten. That bonus was <strong>scrapped from the 2025 season</strong>, so the fastest lap is now a statistic rather than a scoring position.</p>
      
      <h2>Frequently Asked Questions</h2>
      <h3>How many points do you get for winning an F1 race?</h3>
      <p>25 points for first place, then 18, 15, 12, 10, 8, 6, 4, 2 and 1 point for tenth.</p>
      <h3>Is there still a point for the fastest lap?</h3>
      <p>No. The fastest-lap bonus point applied from 2019 to 2024 and was removed for the 2025 season.</p>
      <h3>What is the difference between the two championships?</h3>
      <p>The Drivers' title goes to an individual; the Constructors' title goes to the team with the most combined points.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>Two titles each year: Drivers' and Constructors'.</li>
        <li>Points go to the top 10 (25 down to 1); sprints pay the top eight (8 down to 1).</li>
        <li>Consistency over a long calendar often decides the championship.</li>
      </ul>
    `,
  },
  {
    id: 'explainer-lol-worlds',
    sources: [
      {
        publisher: 'Riot Games (LoL Esports)',
        title: 'Worlds 2025 primer',
        url: 'https://lolesports.com/en-US/news/worlds-2025-primer',
        note: 'Official breakdown of the Play-In, Swiss and Knockout stages',
      },
      {
        publisher: 'Riot Games',
        title: 'League of Legends Competitive Operations',
        url: 'https://competitiveops.riotgames.com/en-US/league-of-legends',
        note: 'Official competitive rulesets and regional structure',
      },
    ],
    title: 'League of Legends Worlds: How the World Championship Works',
    category: 'esports',
    categoryLabel: 'Esports',
    authorId: 'elvis',
    publishedAt: '2026-05-31T09:00:00Z',
    tags: ['Esports', 'League of Legends', 'Guide'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/League_of_Legends_Main_Stage.jpg/1280px-League_of_Legends_Main_Stage.jpg',
    imageAlt: 'A League of Legends tournament stage',
    imageCredit: 'Photo: Hilary Murugu / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'The biggest event in esports, explained — how teams qualify for League of Legends Worlds and how the tournament is won.',
    body: `
<p>The <strong>League of Legends World Championship</strong>, known universally as <em>Worlds</em>, is the crowning event of the competitive <em>League of Legends</em> calendar and one of the most-watched tournaments in all of esports. Staged each autumn by developer <strong>Riot Games</strong>, it gathers the best teams from every professional region to compete for the sport's most coveted prize. For players, organisations and fans alike, Worlds is the moment a full year of practice, roster changes and regional battles finally counts for something. This explainer breaks down what Worlds is, how teams reach it, how the tournament plays out and why it holds such an outsized place in the esports world.</p>

<h2>What Worlds Is and Why It Matters</h2>
<p>Worlds is an annual, invitation-by-merit championship that pits regional champions and top-performing teams against one another in a single global event. It functions much like a World Cup for <em>League of Legends</em>: the domestic seasons decide who qualifies, but the international stage is where legacies are made. A strong regular season or a domestic title is valuable, yet within the community a Worlds trophy is regarded as the ultimate validation of a team's era.</p>
<p>Its importance goes beyond the players. Worlds drives the narratives that define an entire competitive year, shapes the transfer market, and serves as the showcase Riot uses to demonstrate the health and reach of its game. For sponsors and broadcasters, it is the flagship product of a maturing industry.</p>

<h2>How Teams Qualify Through Regional Leagues</h2>
<p>Qualification runs through the professional leagues that operate across the globe. The most prominent include the <strong>LCK</strong> in Korea, the <strong>LPL</strong> in China, the <strong>LEC</strong> in Europe, and the top-tier league covering the Americas. Additional regions, covering areas such as the Asia-Pacific and other emerging scenes, also send representatives.</p>
<p>Not every region receives the same number of places. Riot allocates slots based on how each region has historically performed on the international stage, so the strongest leagues earn more berths. This is why the leading regions frequently send several teams while smaller regions may send only one.</p>
<ul>
<li>Teams typically qualify by winning or placing highly in their regional championship.</li>
<li>Stronger regions receive more slots, reflecting past international results.</li>
<li>Some places are decided through additional qualifying gauntlets or points systems within a region.</li>
</ul>

<h2>How the Tournament Is Structured</h2>
<p>The exact format has evolved over the years, but the broad shape has stayed consistent. Worlds generally opens with a <strong>play-in stage</strong>, where teams from smaller regions and lower regional seeds compete for the final spots in the main event. From there, the tournament moves into a <strong>group or Swiss stage</strong> that narrows the field, before culminating in a <strong>single-elimination knockout bracket</strong>.</p>
<p>The knockout rounds are played as <strong>best-of-five</strong> series, a demanding format that rewards adaptability, deep champion pools and strategic drafting across multiple games. A single off-day can end a team's run, which adds enormous tension to every quarter-final, semi-final and the grand final itself.</p>

<h2>The Summoner's Cup and the Spectacle</h2>
<p>Champions lift the <strong>Summoner's Cup</strong>, an imposing silver trophy that has become an icon of the sport. Winning it confers lasting prestige, and the players who hoist it are enshrined in the game's history.</p>
<p>The event is staged with the scale of a major sporting occasion. Matches are played in large arenas, often selling out venues across host cities, and the grand final in particular is treated as a cultural showpiece.</p>
<ul>
<li>Elaborate opening ceremonies, frequently blending live music with augmented-reality effects.</li>
<li>Multi-language broadcasts reaching a vast global audience online and in venues.</li>
<li>Production values comparable to traditional televised sport.</li>
</ul>

<h2>Rivalries, Dynasties and Competitive Stakes</h2>
<p>Much of Worlds' drama comes from <strong>regional rivalry</strong>. The Korean and Chinese leagues in particular have traded international dominance, and matches between their representatives carry the weight of national and regional pride. When a Western team topples an East Asian powerhouse, it becomes a landmark moment.</p>
<p>The tournament has also produced <strong>dynasties</strong>: organisations and rosters that string together sustained success and reshape how the game is played. These runs of dominance set the standards that every other team measures itself against, and dethroning a dynasty is treated as a defining achievement.</p>

<h2>Frequently Asked Questions</h2>
<h3>How often is Worlds held?</h3>
<p>Worlds takes place once a year, typically in the autumn, marking the climax of that season's competitive circuit before rosters and the metagame reset for the following year.</p>

<h3>Do all regions get the same number of teams?</h3>
<p>No. Slot allocation is weighted toward regions with stronger international track records, so the most successful leagues send more teams while smaller regions may qualify only a single representative.</p>

<h3>What format are the deciding matches played in?</h3>
<p>The knockout stage is contested in best-of-five series, meaning a team must win three games to advance. This longer format tests strategic depth and the ability to adjust between games.</p>

<h2>Key Takeaways</h2>
<ul>
<li>Worlds is the annual global championship of <em>League of Legends</em>, run by Riot Games and regarded as the sport's ultimate prize.</li>
<li>Teams qualify through regional leagues such as the LCK, LPL, LEC and the Americas league, with stronger regions earning more slots.</li>
<li>The event moves from a play-in through a group or Swiss stage to a single-elimination, best-of-five knockout bracket.</li>
<li>Winners lift the Summoner's Cup amid arena-scale production, fierce regional rivalries and the making of competitive dynasties.</li>
</ul>
      `,
  },
  {
    id: 'history-of-football',
    sources: [
      {
        publisher: 'IFAB',
        title: 'Laws of the Game — Law 11: Offside',
        url: 'https://www.theifab.com/laws/latest/offside/',
        note: 'The governing text defining offside position and offence',
      },
    ],
    title: 'A Brief History of Football: From Folk Game to Global Spectacle',
    category: 'football',
    categoryLabel: 'Football',
    authorId: 'elvis',
    publishedAt: '2026-05-29T09:00:00Z',
    isTrending: true,
    tags: ['Football', 'History', 'Feature'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Galatasaray-Fenerbah%C3%A7e_match_%281923%29.jpg',
    imageCredit: 'Photo via Wikimedia Commons (public domain)',
    imageAlt: 'A historic football match between Galatasaray and Fenerbahçe in 1923',
    summary:
      'From chaotic medieval village games to a sport watched by billions — how football became the world’s game.',
    body: `
      <p>Football is the most popular sport on the planet, played and watched by billions. But the modern game we know today is the result of centuries of evolution from far rougher and more chaotic origins.</p>
      <h2>Ancient and Folk Origins</h2>
      <p>Ball games involving kicking date back to the ancient world, from China's "cuju" to games played in Greece and Rome. In medieval Europe, "folk football" took hold — vast, rule-light contests between villages that could involve hundreds of players and few boundaries beyond the landscape itself.</p>
      <h2>The Laws of the Game</h2>
      <p>The decisive moment came in 1863, when representatives of English clubs met in London to form the Football Association and agree a single set of rules. Standardising the laws — including banning the carrying of the ball — split football (soccer) from rugby and gave the sport a common framework for the first time.</p>
      <h2>Going Global</h2>
      <p>From Britain the game spread rapidly through trade, education and empire, taking root across Europe and South America. FIFA was founded in 1904 to govern the international game, and the first FIFA World Cup was staged in Uruguay in 1930 — giving football its global showpiece.</p>
      <h2>Professionalism and Competition</h2>
      <p>Domestic leagues and cup competitions professionalised the sport through the 20th century. European club competition, launched in the 1950s, eventually grew into the Champions League, while national leagues across the world developed passionate followings of their own.</p>
      <h2>The Modern Era</h2>
      <p>Television, sponsorship and global stars turned football into a multi-billion-dollar industry. Players became worldwide icons, transfer fees soared, and the World Cup grew into one of the most-watched events on Earth. Technology such as VAR and goal-line systems has since reshaped how the game is officiated.</p>
      <h2>Why It Endures</h2>
      <p>For all the money and modernisation, football's appeal remains rooted in the same simplicity that made those village games so popular: a ball, two goals, and the fact that anyone, anywhere, can play.</p>
            <h2>The Split Between Football and Rugby</h2>
      <p>The 1863 meeting did not simply create one set of rules; it forced a lasting divide. Clubs disagreed over whether players should be allowed to handle and carry the ball and to tackle opponents physically. Those who favoured a handling, running game went on to develop rugby football, while those who backed a kicking, dribbling game formed the basis of association football. The word soccer itself comes from an abbreviation of association. From that point the two codes grew as separate sports, each with its own governing body, traditions and following.</p>
      <h2>The Football League and Early Professionalism</h2>
      <p>Codified rules created a need for regular, organised competition. Cup tournaments came first, but clubs soon wanted a fixed programme of league fixtures to sustain interest across a season. The formation of league football in England during the late nineteenth century gave the sport a template that was copied around the world. It also brought a fierce debate about payment. Early football prized amateur ideals, yet leading clubs increasingly paid their best players, and professionalism was eventually accepted rather than outlawed. That acceptance allowed clubs to attract talent, charge admission and build the supporter culture that still defines the game.</p>
      <h2>The Growth of International and Continental Competition</h2>
      <p>As football spread, national teams and clubs sought to test themselves beyond their own borders. The World Cup gradually expanded from a modest gathering of nations into a tournament reached through qualifying campaigns on every continent. Alongside it, regional confederations organised their own championships for national teams and clubs, giving the calendar a steady rhythm of domestic, continental and global competition. This layering of tournaments is one reason football sustains attention almost year-round, with something meaningful nearly always at stake somewhere in the world.</p>
      <h2>More Than a Game: Football and Culture</h2>
      <p>Football's reach extends far beyond the pitch. Clubs are woven into the identity of towns and cities, passed down through families and tied to local pride. Major matches can bring entire nations to a standstill, and the sport has long served as a stage for expressions of community, rivalry and belonging. It has also reflected wider social change, opening up over time to broader participation and reaching audiences who may never attend a match in person. That cultural weight, as much as the action itself, helps explain the game's enduring hold.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>When were the rules of football created?</h3>
      <p>In 1863, when the Football Association was formed in England.</p>
      <h3>When was the first World Cup?</h3>
      <p>In 1930, hosted and won by Uruguay.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>Football evolved from chaotic medieval folk games into a codified sport in 1863.</li>
        <li>FIFA (1904) and the first World Cup (1930) globalised the game.</li>
        <li>Its enduring appeal lies in its fundamental simplicity.</li>
      </ul>
    `,
  },
  {
    id: 'var-explained',
    sources: [
      {
        publisher: 'IFAB',
        title: 'Laws of the Game — Video Assistant Referee (VAR) protocol',
        url: 'https://www.theifab.com/laws/latest/video-assistant-referee-var-protocol/',
        note: 'The protocol setting out when a VAR may intervene',
      },
      {
        publisher: 'IFAB',
        title: 'Laws of the Game — Law 11: Offside',
        url: 'https://www.theifab.com/laws/latest/offside/',
        note: 'The governing text defining offside position and offence',
      },
    ],
    title: 'VAR Explained: How the Video Assistant Referee Works in Football',
    category: 'football',
    categoryLabel: 'Football',
    authorId: 'elvis',
    publishedAt: '2026-06-12T09:00:00Z',
    tags: ['Football', 'VAR', 'Guide'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/City_of_Manchester_Stadium_Crowd_Against_Hull.jpg/1280px-City_of_Manchester_Stadium_Crowd_Against_Hull.jpg',
    imageAlt: 'A packed football stadium',
    imageCredit: 'Photo: AGilhooley / CC BY-SA 3.0 via Wikimedia Commons',
    summary:
      'Few innovations have changed football like VAR. Here’s what it reviews, how a decision is made, and why it still sparks debate.',
    body: `
      <p>The Video Assistant Referee (VAR) is now a fixture of top-level football, including at the World Cup. It uses video replays to help the on-field referee correct clear and obvious errors — but only in four specific situations.</p>
      <h2>What VAR Can Review</h2>
      <ul>
        <li><strong>Goals</strong> — and any infringement in the build-up (offside, handball, fouls).</li>
        <li><strong>Penalty decisions</strong> — whether a penalty should or should not have been given.</li>
        <li><strong>Direct red cards</strong> — not second yellow cards.</li>
        <li><strong>Mistaken identity</strong> — when the referee books the wrong player.</li>
      </ul>
      <h2>How a Decision Is Made</h2>
      <p>A VAR team reviews footage and recommends a check only for "clear and obvious" errors. The referee can then watch the replay pitch-side at the Referee Review Area before making the final call — the on-field official always has the last word.</p>
      <h2>The "Clear and Obvious" Threshold</h2>
      <p>VAR is not meant to re-referee every decision. It intervenes only when the original call is clearly wrong, which is why many subjective calls are left to the referee's on-field judgement even after a check.</p>
      <h2>Why It Is Still Debated</h2>
      <p>Supporters say VAR gets more big calls right; critics point to long delays, the breaking of momentum, tight offside lines decided by millimetres, and the loss of spontaneous goal celebrations while fans wait for a check.</p>
      <h2>VAR at the World Cup</h2>
      <p>Since its introduction at the 2018 World Cup, VAR has become standard at the tournament, and technologies such as semi-automated offside detection have been added to speed up and sharpen decisions.</p>
            <h2>Inside the VAR Booth</h2>
      <p>VAR is not a single person but a small team working away from the pitch, usually in a dedicated operations room filled with monitors. The lead official, the video assistant referee, is typically a qualified referee who watches the match through multiple camera angles. An assistant video assistant referee, or AVAR, helps by tracking the live action and managing communication so nothing is missed during a review. A replay operator selects and lines up the relevant footage at speed, so the officials can see the clearest angles without delay. This division of labour is designed to keep the process organised under intense time pressure.</p>
      <h2>Checks, Reviews and the On-Field Review</h2>
      <p>It helps to separate two stages. A check happens quietly on almost every major incident: the VAR team looks at the replay in the background while play continues, and if nothing appears wrong the game carries on uninterrupted. A review is the more visible step that follows only when the footage suggests a possible serious error. When the referee decides to conduct an on-field review, they signal it by drawing the outline of a screen in the air with their hands, then walk to the pitch-side monitor to judge the incident personally before confirming or changing the original decision.</p>
      <h2>Semi-Automated Offside Technology</h2>
      <p>One of the biggest advances has been semi-automated offside detection. Rather than relying solely on officials manually drawing lines on a frozen frame, the system uses multiple cameras to track the ball and numerous points on each player's body many times per second. Software then helps determine the precise moment the ball is played and the position of the relevant players, producing a faster and more consistent offside judgement. The technology assists the officials rather than replacing them, and a human still confirms the outcome, but it reduces the long delays that tight offside calls once caused.</p>
      <h2>The Human Element and the Future of Officiating</h2>
      <p>For all its cameras and software, VAR is still built around human judgement. Deciding what counts as a serious foul, a deliberate handball or a genuine error remains a matter of interpretation, which is why fans can watch the same replay and reach opposite conclusions. The direction of travel is towards technology that settles factual questions, such as whether a ball crossed a line or a player was offside, quickly and automatically, while leaving the subjective calls to trained officials. Balancing accuracy, speed and the natural flow of the game is likely to shape football officiating for years to come.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>What four things can VAR review?</h3>
      <p>Goals, penalties, direct red cards and mistaken identity.</p>
      <h3>Does VAR make the final decision?</h3>
      <p>No — it advises, but the on-field referee always makes the final call.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>VAR reviews only four match-changing situations.</li>
        <li>It intervenes for "clear and obvious" errors; the referee decides.</li>
        <li>It improves accuracy but remains a source of debate.</li>
      </ul>
    `,
  },
  {
    id: 'dota-the-international',
    sources: [
      {
        publisher: 'Valve',
        title: 'The International 2024',
        url: 'https://www.dota2.com/international2024',
        note: 'Official tournament page',
      },
      {
        publisher: 'Valve',
        title: 'The International Battle Pass',
        url: 'https://www.dota2.com/international/battlepass',
        note: 'Official source for how community purchases fund the prize pool',
      },
    ],
    title: 'The International: How Dota 2’s Biggest Tournament Works',
    category: 'esports',
    categoryLabel: 'Esports',
    authorId: 'elvis',
    publishedAt: '2026-06-10T09:00:00Z',
    tags: ['Esports', 'Dota 2', 'Guide'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/2019_SEA_Games_Esports_Tekken_7_MAS_vs_INA.jpg/1280px-2019_SEA_Games_Esports_Tekken_7_MAS_vs_INA.jpg',
    imageAlt: 'Players competing at an esports tournament',
    imageCredit: 'Photo: Hariboneagle927 / CC BY-SA 3.0 via Wikimedia Commons',
    summary:
      'The International is Dota 2’s world championship — famous for record prize pools funded by the community itself. Here’s how it works.',
    body: `
      <p>The International (TI) is the annual world championship of Valve's Dota 2, and for years it boasted the largest prize pools in all of esports. Here are the essentials.</p>
      <h2>Community-Funded Prize Pools</h2>
      <p>What made TI famous is that fans help fund the prize pool: a portion of in-game Battle Pass and event sales is added to the pot, which historically pushed it past <strong>$30–40 million</strong> in peak years — far beyond a typical esports event and a record for the industry.</p>
      <h2>The Format</h2>
      <p>The world's top teams qualify through regional circuits and direct invites, then compete in a group stage followed by a double-elimination main-event bracket. Matches are best-of-three, with a best-of-five grand final that can stretch deep into a single dramatic night.</p>
      <h2>The Aegis of Champions</h2>
      <p>Winners lift the <strong>Aegis of Champions</strong>, one of the most prestigious trophies in gaming. Victory cements a roster's place in Dota history — and often delivers a life-changing payday split among the players.</p>
      <h2>A Global Spectacle</h2>
      <p>Held in major arenas around the world, TI combines elite play with elaborate production and a passionate live crowd. Its mix of enormous stakes and unpredictable, high-skill gameplay has produced some of esports' most memorable moments.</p>
      <h2>Why It Matters</h2>
      <p>For the Dota 2 community, TI is the event that defines the competitive year. The double-elimination format rewards resilience, and the community-funded prize pool gives fans a direct stake in the spectacle.</p>
            <h2>A Quick Guide to Dota 2 for Newcomers</h2>
      <p>To understand why The International matters, it helps to know the game beneath it. Dota 2 is a <strong>multiplayer online battle arena</strong> (MOBA) in which two teams of five players face off on a single map. Each player controls one hero from a large and varied roster, and the overriding objective is to destroy the opposing team's <strong>Ancient</strong>, a heavily defended structure at the heart of their base.</p>
      <p>Getting there takes teamwork, map awareness and constant decision-making. Players gather gold and experience to grow stronger over the course of a match, push through defensive towers, and coordinate team fights that can swing the balance of power in seconds. Because the hero pool is so large and every game begins with a drafting phase, no two matches unfold in quite the same way, a depth that keeps the competitive scene endlessly watchable.</p>
      <h2>How the Double-Elimination Bracket Works</h2>
      <p>The main event's format is central to the drama. In a <strong>double-elimination</strong> bracket, teams begin in the <strong>upper bracket</strong>, where a single series loss does not end their run. A defeated team instead drops to the <strong>lower bracket</strong>, where they must keep winning to survive; a second loss eliminates them entirely.</p>
      <p>This structure rewards resilience and produces some of the tournament's most compelling storylines. A team knocked down early can grind its way back through a gruelling run of must-win matches, while upper-bracket teams enjoy a valuable safety net and a shorter path to the final. The result is a format that punishes complacency but keeps hope alive for teams willing to fight through adversity.</p>
      <h2>Why TI Changed Esports Economics</h2>
      <p>The International's crowdfunded prize model did more than generate headlines. It showed that a dedicated community could underwrite a tournament on a scale traditional sponsorship struggled to match. By letting fans contribute directly through in-game purchases, the event tied its spectacle to the passion of the players who love the game, and gave supporters a genuine stake in the outcome. That approach influenced how the wider industry thought about funding, fan engagement and the commercial potential of competitive gaming.</p>
      <h2>The Weight of a Best-of-Five Final</h2>
      <p>Few moments in gaming carry the tension of a grand final. Stretching across a best-of-five series, it demands not only mechanical skill but composure under enormous pressure, with lasting prestige on the line. Momentum can shift game by game, forcing teams to adapt their drafts and strategies on the fly, and a single decisive team fight can define which roster lifts the trophy.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>What is the Dota 2 world championship called?</h3>
      <p>The International, or "TI".</p>
      <h3>Why are the prize pools so large?</h3>
      <p>Because fans crowdfund them through in-game purchases that add to the pot.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>TI is Dota 2's annual world championship, run by Valve.</li>
        <li>Fan-funded prize pools made it the richest in esports history.</li>
        <li>Champions lift the Aegis of Champions after a double-elimination bracket.</li>
      </ul>
    `,
  },
  {
    id: 'offside-rule-explained',
    sources: [
      {
        publisher: 'IFAB',
        title: 'Laws of the Game — Law 11: Offside',
        url: 'https://www.theifab.com/laws/latest/offside/',
        note: 'The governing text defining offside position and offence',
      },
      {
        publisher: 'IFAB',
        title: 'Laws of the Game — Video Assistant Referee (VAR) protocol',
        url: 'https://www.theifab.com/laws/latest/video-assistant-referee-var-protocol/',
        note: 'The protocol setting out when a VAR may intervene',
      },
    ],
    title: 'The Offside Rule Explained: Football’s Most Debated Law',
    category: 'football',
    categoryLabel: 'Football',
    authorId: 'elvis',
    publishedAt: '2026-06-08T09:00:00Z',
    tags: ['Football', 'Rules', 'Guide'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Crowd_at_Dora_Stadium.jpg/1280px-Crowd_at_Dora_Stadium.jpg',
    imageAlt: 'A football crowd at a stadium',
    imageCredit: 'Photo: TrickyH / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'Offside is football’s most argued-about rule. Here’s the simple version of what it actually means.',
    body: `
<p>Few laws in football provoke as much passion, confusion and pub-table debate as the offside rule. It has been rewritten, reinterpreted and dissected more than almost any other part of the game, yet supporters, pundits and even players still argue over what it actually means. At its heart the rule is simple: it exists to stop attackers from loitering next to the goal and waiting for an easy tap-in. Putting that principle into practice, however, is where things become gloriously complicated. Here is a clear, up-to-date guide to how offside really works.</p>

<h2>What Counts as an Offside Position</h2>
<p>A player is in an <strong>offside position</strong> if they are in the opponents' half and nearer to the opponents' goal line than both the ball and the second-to-last defender. In most situations the last defender is the goalkeeper, so the rule effectively means being beyond the last outfield defender. It is worth stressing that any part of the body a player can legally score with counts when judging the line, so the arms and hands are ignored but the head, torso and feet are all measured.</p>
<p>Crucially, simply standing in an offside position is <em>not</em> an offence. The laws are careful to distinguish position from punishment, and that distinction is the source of much of the confusion around the modern game.</p>

<h2>Position Versus Offence: Active Play</h2>
<p>A player is only penalised if, at the moment a teammate plays or touches the ball, they are in an offside position <em>and</em> become involved in active play. The laws define three ways this can happen:</p>
<ul>
<li><strong>Interfering with play</strong> — touching or playing the ball passed or touched by a teammate.</li>
<li><strong>Interfering with an opponent</strong> — preventing an opponent from playing the ball, for example by blocking their line of vision or challenging them for it.</li>
<li><strong>Gaining an advantage</strong> — playing a ball that has rebounded off the goalpost, crossbar, an opponent or a match official while in an offside position.</li>
</ul>
<p>This is why you often see an attacker standing in an offside position with play waved on. If they never touch the ball and never affect an opponent, no offence has occurred.</p>

<h2>Situations Where You Cannot Be Offside</h2>
<p>Several circumstances make offside impossible, and knowing them clears up a great deal of misunderstanding:</p>
<ul>
<li>A player in their <strong>own half</strong> of the pitch when the ball is played cannot be offside.</li>
<li>A player <strong>level</strong> with the second-to-last defender, or level with the last two defenders, is onside.</li>
<li>A player who receives the ball directly from a <strong>throw-in, corner kick or goal kick</strong> cannot be offside, regardless of position.</li>
</ul>
<p>That last point surprises many fans. A striker can stand behind the entire defence at a corner and still score legally, because offside does not apply to those set pieces.</p>

<h2>How the Offside Line Is Judged</h2>
<p>The decisive moment is when the ball is played by the attacking teammate, not when it is received. Assistant referees must effectively freeze that instant in their minds while tracking both the passer and the runner. Given that top players sprint at high speed, judging a marginal call with the naked eye is extraordinarily difficult, and honest human error is inevitable. This is precisely the gap that technology was introduced to close.</p>

<h2>VAR and Semi-Automated Offside Technology</h2>
<p>The Video Assistant Referee (VAR) system allows offside calls in the build-up to a goal to be reviewed. Officials identify the frame where the ball is played and draw lines to compare the attacker and the defender. Early implementations were slow and relied on manually placed lines, which fed accusations that goals were being ruled out by mere millimetres.</p>
<p><strong>Semi-automated offside technology</strong> was developed to speed this up and improve consistency. Using multiple tracking cameras and, in some competitions, a sensor inside the ball, the system pinpoints the exact moment of the pass and the players' body positions, then generates an alert and a clear graphic for the officials. It still requires a human to confirm the decision, hence "semi-automated", but it has dramatically reduced the time taken to reach a verdict.</p>

<h2>Why the Rule Remains Controversial</h2>
<p>Even with cameras and sensors, offside divides opinion. Many argue that ruling out goals for a shoulder or toe being fractionally ahead punishes attacking football and ignores the rule's original spirit. Others counter that a line is a line, and consistency matters more than sentiment. Proposals to reward the attacker in tight calls, or to require "daylight" between players, continue to be debated by lawmakers. As long as the margins are measured in centimetres, the arguments will endure.</p>

<h2>Frequently Asked Questions</h2>
<h3>Can you be offside in your own half?</h3>
<p>No. A player level with or behind the halfway line at the moment the ball is played cannot be offside, however far forward the defence has pushed.</p>

<h3>Is a player offside straight from a corner?</h3>
<p>No. A player cannot be penalised for offside if they receive the ball directly from a corner kick, throw-in or goal kick.</p>

<h3>Does the attacker's arm count for offside?</h3>
<p>No. Only parts of the body with which a player can legally score are considered, so the arms and hands are excluded when the offside line is drawn.</p>

<h2>Key Takeaways</h2>
<ul>
<li>Being in an offside position is not an offence unless the player becomes involved in active play.</li>
<li>You cannot be offside in your own half, when level with the second-to-last defender, or directly from a throw-in, corner or goal kick.</li>
<li>The decisive moment is when the ball is played, not when it is received.</li>
<li>VAR and semi-automated technology have improved accuracy and speed, but tight margins keep the rule fiercely debated.</li>
</ul>
      `,
  },
  {
    id: 'messi-world-cup-journey',
    sources: [
      {
        publisher: 'FIFA',
        title: 'How the FIFA World Cup 26 will work with 48 teams',
        url: 'https://www.fifa.com/en/articles/article-fifa-world-cup-2026-mexico-canada-usa-new-format-tournament-football-soccer',
        note: 'Official explanation of the 48-team format and round of 32',
      },
      {
        publisher: 'CBS Sports',
        title: 'Lionel Messi announces international retirement: Argentina star won 2022 World Cup and was runner up in 2026',
        url: 'https://www.cbssports.com/soccer/news/lionel-messi-retirement-argentina-2022-world-cup-s-runner-2026/',
        note: 'Retirement announcement, 31 August 2026',
      },
      {
        publisher: 'ESPN',
        title: 'Argentina legend Lionel Messi announces international retirement',
        url: 'https://www.espn.com/soccer/story/_/id/49266819/lionel-messi-argentina-international-retirement-world-cup-copa-america',
        note: 'Background to the decision',
      },
      {
        publisher: 'NBC Sports',
        title: '2026 World Cup award winners: Golden Boot, Golden Ball, Best Young Player, Golden Glove',
        url: 'https://www.nbcsports.com/soccer/news/2026-world-cup-award-winners-golden-boot-golden-ball-best-young-player-golden-glove',
        note: 'Messi’s eight goals and Silver Ball in 2026',
      },
    ],
    title: 'Lionel Messi: The World Cup Journey to Glory in 2022',
    category: 'football',
    categoryLabel: 'World Cup',
    authorId: 'elvis',
    publishedAt: '2026-06-09T10:00:00Z',
    updatedAt: '2026-10-18T09:00:00Z',
    isWorldCup: true,
    isTrending: true,
    tags: ['World Cup', 'Lionel Messi', 'Argentina', 'Feature'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Lionel_Messi_WC2022.jpg',
    imageAlt: 'Lionel Messi playing for Argentina at the 2022 World Cup',
    imageCredit: 'Photo: Hossein Zohrevand / CC BY 4.0 via Wikimedia Commons',
    summary:
      'For Lionel Messi, the one prize that eluded him for years finally came in Qatar 2022. Here’s the story of his long road to World Cup glory.',
    body: `
      <p>For most of his career, Lionel Messi — widely regarded as one of the greatest footballers ever — carried one unanswered question: could he win the World Cup? In December 2022, in Qatar, he finally answered it. This is the story of a journey defined by heartbreak, persistence and ultimate redemption.</p>
      <h2>Early Tournaments and Near Misses</h2>
      <p>Messi burst onto the World Cup scene as a teenager in 2006, scoring on his tournament debut. In 2010 Argentina reached the quarter-finals before a heavy defeat to Germany, and in 2014 the pain deepened: Messi dragged an unfancied side all the way to the final, won the tournament's Golden Ball, but lost the showpiece to Germany after extra time. So close, yet without the prize.</p>
      <h2>The 2018 Setback</h2>
      <p>Four years later in Russia, Argentina laboured. They scraped out of the group and were knocked out in the round of 16 by eventual champions France in a seven-goal classic. For many, it looked like Messi's World Cup chance had gone for good.</p>
      <h2>Redemption in Qatar 2022</h2>
      <p>The 2022 campaign began in disaster — a shock 2-1 defeat to Saudi Arabia. But Argentina regrouped, beating Mexico and Poland to top the group, then edging Australia, the Netherlands (on penalties) and Croatia in the knockouts. Messi was magnificent throughout, scoring and creating in equal measure.</p>
      <p>The final against France is regarded as one of the greatest ever played. Argentina led 2-0, were pegged back to 2-2, went ahead in extra time, were caught again at 3-3 by a Kylian Mbappé hat-trick, and finally won 4-2 on penalties. Messi scored twice in the final and was named the tournament's best player.</p>
      <h2>What It Meant for His Legacy</h2>
      <p>The title completed the set. Added to his club honours and record number of Ballon d'Or awards, the World Cup silenced the last argument against him and, for many, settled the "greatest of all time" debate in his favour.</p>
      <h2>The Last Chapter: 2026</h2>
      <p><em>Added 18 October 2026.</em> Messi played a sixth World Cup in 2026 and came close to a second title. He scored eight goals, finishing second in the scoring race behind Kylian Mbappé, and captained Argentina to the final. There they lost 1–0 to Spain after extra time, with Ferran Torres scoring in the 106th minute. Messi was given the Silver Ball as the tournament's second-best player, behind Spain's Rodri.</p>
      <p>On 31 August 2026 he announced on social media that he was retiring from the Argentina national team. He continues to play club football for Inter Miami.</p>
      <h2>Messi's World Cup, by the Numbers</h2>
      <ul>
        <li>6 World Cups contested (2006–2026).</li>
        <li>21 World Cup goals, second on the all-time list behind Kylian Mbappé (22).</li>
        <li>2 Golden Ball awards (best player), in 2014 and 2022, plus the Silver Ball in 2026.</li>
        <li>1 World Cup title (2022), plus runners-up medals in 2014 and 2026.</li>
      </ul>
            <h2>The Long Wait and Argentina's Expectations</h2>
      <p>Few players have carried a nation's hopes quite like Messi carried Argentina's. In a country that reveres its footballing history, the pressure to deliver a senior international trophy followed him for well over a decade. The burden was sharpened by a run of painful final defeats: beaten in the 2014 World Cup final, Argentina also lost consecutive Copa América finals in the middle of that decade, moments that led Messi at one point to step away from the national team. For years, the debate raged over whether he could translate his club brilliance onto the international stage.</p>
      <h2>The 2021 Turning Point</h2>
      <p>The breakthrough finally came in 2021, when Messi captained Argentina to the Copa América title — his first major honour with the senior national side. Ending that long wait appeared to lift an enormous weight from his shoulders. Freed from the question of whether he could win with Argentina, he arrived at the 2022 World Cup as the established leader of a confident, well-drilled team. That triumph is now widely seen as the foundation on which the World Cup success in Qatar was built.</p>
      <h2>From Prodigy to Captain</h2>
      <p>Messi's role within the Argentina side evolved dramatically over his career. The teenage prodigy of 2006, deployed as an attacking spark, matured into the team's captain, creative hub and emotional leader. By 2022 he was as likely to drop deep and orchestrate play as to score himself, guiding a younger group of teammates who visibly rallied around him. That blend of individual quality and generous leadership was central to how Argentina navigated the tournament's tightest moments.</p>
      <h2>His Place in the Argentina Pantheon</h2>
      <p>Victory in 2022 invited comparisons with Diego Maradona, the icon who inspired Argentina's 1986 triumph and remains a national hero. Rather than settling an argument, the World Cup allowed Messi to stand alongside Maradona in the country's affections — two very different players, from different eras, each having delivered football's greatest prize. For many Argentinians, the achievement secured Messi's status as one of the most beloved figures in the nation's sporting history.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>When did Messi win the World Cup?</h3>
      <p>In 2022, captaining Argentina to victory over France in the final.</p>
      <h3>How many World Cup goals does Messi have?</h3>
      <p>21, scored across six tournaments from 2006 to 2026.</p>
      <h3>Has Messi retired from international football?</h3>
      <p>Yes. He announced his retirement from the Argentina national team on 31 August 2026, six weeks after losing the 2026 final to Spain.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>Messi endured years of near-misses, most painfully the 2014 final.</li>
        <li>His 2022 triumph capped one of football's great individual stories.</li>
        <li>He reached a third final in 2026, losing to Spain, and retired from international football that August.</li>
      </ul>
    `,
  },
  {
    id: 'ronaldo-world-cup-records',
    sources: [
      {
        publisher: 'FIFA',
        title: 'How the FIFA World Cup 26 will work with 48 teams',
        url: 'https://www.fifa.com/en/articles/article-fifa-world-cup-2026-mexico-canada-usa-new-format-tournament-football-soccer',
        note: 'Official explanation of the 48-team format and round of 32',
      },
      {
        publisher: 'FIFA',
        title: 'Teams in the FIFA World Cup 2026: full 48-team list',
        url: 'https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/teams',
        note: 'Official list of qualified teams',
      },
      {
        publisher: 'The National',
        title: 'Cristiano Ronaldo got off the mark at the 2026 World Cup with two goals in Portugal’s 5-0 win over Uzbekistan',
        url: 'https://www.thenationalnews.com/sport/world-cup-2026/2026/06/24/cristiano-ronaldo-six-world-cups/',
        note: 'Ronaldo becomes the first player to score at six World Cups',
      },
      {
        publisher: 'NBC Bay Area',
        title: 'Spain vs Portugal: score and Cristiano Ronaldo’s World Cup exit',
        url: 'https://www.nbcbayarea.com/world-cup/spain-portugal-score-cristiano-ronaldo/4109553/',
        note: 'Round-of-16 report, 6 July 2026',
      },
    ],
    title: 'Cristiano Ronaldo at the World Cup: Records and the 2026 Question',
    category: 'football',
    categoryLabel: 'World Cup',
    authorId: 'elvis',
    publishedAt: '2026-06-08T10:00:00Z',
    updatedAt: '2026-10-18T09:00:00Z',
    isWorldCup: true,
    isTrending: true,
    tags: ['World Cup', 'Cristiano Ronaldo', 'Portugal', 'Feature'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Cristiano-ronaldo-2491446_960_720.jpg/1280px-Cristiano-ronaldo-2491446_960_720.jpg',
    imageAlt: 'Cristiano Ronaldo',
    imageCredit: 'Photo via Wikimedia Commons (CC0)',
    summary:
      'One of the game’s greatest goalscorers, Cristiano Ronaldo has a long World Cup history — and 2026 could write its final chapter.',
    body: `
      <p>Cristiano Ronaldo is one of the most prolific and enduring footballers in history — a serial winner at club level and the all-time leading scorer in men's international football. Yet across a glittering career, the World Cup itself has remained tantalisingly out of reach. As 2026 approaches, his World Cup story takes on extra meaning.</p>
      <h2>A Long World Cup History</h2>
      <p>Ronaldo first appeared at a World Cup in 2006 as a rising star, and has represented Portugal at every edition since. Along the way he set a notable record: scoring at five different World Cups (2006, 2010, 2014, 2018 and 2022) — a feat no other male player had achieved. His memorable 2018 hat-trick against Spain, capped by a stoppage-time free-kick, ranks among the tournament's iconic individual performances.</p>
      <h2>The Trophy That Got Away</h2>
      <p>For all his individual brilliance, the World Cup is the one prize missing from Ronaldo's collection. He has won the European Championship with Portugal (Euro 2016) and a UEFA Nations League title, but his best World Cup run ended at the semi-final stage in 2006. In 2022, Portugal reached the quarter-finals before falling to Morocco — with Ronaldo controversially starting on the bench in the knockout games.</p>
      <h2>Records and Achievements</h2>
      <ul>
        <li>All-time leading scorer in men's international football.</li>
        <li>Five Ballon d'Or awards and five UEFA Champions League titles.</li>
        <li>One of the very few players to score in five separate World Cups.</li>
        <li>Euro 2016 and UEFA Nations League winner with Portugal.</li>
      </ul>
      <h2>The 2026 Question</h2>
      <p>By 2026 Ronaldo will be 41 — an age at which even legends rarely compete at the very top. Whether he features, and in what role, is one of the tournament's compelling subplots. Win or lose, his sheer longevity at the elite level — still scoring regularly years after most peers retired — is itself one of sport's remarkable stories.</p>
      <h2>The Answer: How 2026 Went</h2>
      <p><em>Added 18 October 2026.</em> Ronaldo did play, and he added one more record. He scored twice in Portugal's 5–0 group win over Uzbekistan, in the 6th and 39th minutes, and became the first player to score at six different World Cups.</p>
      <p>The trophy still escaped him. Portugal went out in the round of 16 on 6 July, beaten 1–0 by Spain, the eventual champions, through a stoppage-time goal from Mikel Merino. Ronaldo had said before the tournament that 2026 would be his last World Cup.</p>
            <h2>Longevity Built on Professionalism</h2>
      <p>That Ronaldo remains a serious footballer into his forties owes much to a famous dedication to fitness and preparation. Throughout his career he has been renowned for a meticulous approach to training, diet, recovery and conditioning — habits often cited by teammates and coaches as the reason he has sustained elite performance far longer than most. In a sport where the physical demands typically force even great players into retirement in their mid-thirties, his continued sharpness is a study in modern athletic professionalism.</p>
      <h2>A Career of Goalscoring Milestones</h2>
      <p>Ronaldo's individual scoring achievements are among the most extensive in the game's history. He is widely recognised as the all-time leading scorer in men's international football, and across a long club career in England, Spain, Italy and beyond he has accumulated a vast tally of goals in domestic leagues and in European competition. Rather than any single record, it is the sheer accumulation — season after season, across multiple countries and eras — that defines his goalscoring legacy.</p>
      <h2>The Emotional Pull of a Final World Cup</h2>
      <p>For a player who has won almost everything else, the prospect of one last World Cup carries obvious emotional weight. It is the one major team honour to have eluded him, and a 2026 appearance would likely represent a final opportunity on the sport's grandest stage. Whatever role he plays, the sight of a veteran competing at that level — and the reaction of supporters who have followed his career for two decades — would be one of the tournament's most human storylines.</p>
      <h2>Individual Greatness and Team Trophies</h2>
      <p>Ronaldo's World Cup story also frames one of football's enduring debates: how far individual brilliance can carry a team. Portugal have produced a wealth of talent around him, and their strength in depth gives the national side genuine ambition. Yet the World Cup is the ultimate team endeavour, decided by collective performance over a punishing month. His honours with Portugal — a European Championship and a Nations League — show what is possible; the missing World Cup is a reminder that even the greatest individuals depend on the team around them.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Has Cristiano Ronaldo ever won the World Cup?</h3>
      <p>No. It is the one major trophy missing from his career, despite winning Euro 2016 and the Nations League with Portugal.</p>
      <h3>How many World Cups has Ronaldo played in?</h3>
      <p>Six (2006–2026), and he scored in every one of them. No other player has scored at six World Cups.</p>
      <h3>How far did Portugal go in 2026?</h3>
      <p>The round of 16, where they lost 1–0 to Spain.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>Ronaldo is the only player to score at six different World Cups, a record he set in 2026.</li>
        <li>The World Cup remains the one major honour to elude him.</li>
        <li>His final World Cup ended in the round of 16 against the eventual champions, Spain.</li>
      </ul>
    `,
  },
  {
    id: 'messi-vs-ronaldo-rivalry',
    sources: [
      {
        publisher: 'FIFA',
        title: 'How the FIFA World Cup 26 will work with 48 teams',
        url: 'https://www.fifa.com/en/articles/article-fifa-world-cup-2026-mexico-canada-usa-new-format-tournament-football-soccer',
        note: 'Official explanation of the 48-team format and round of 32',
      },
    ],
    title: 'Messi vs Ronaldo: Inside Football’s Greatest Rivalry',
    category: 'football',
    categoryLabel: 'Football',
    authorId: 'elvis',
    publishedAt: '2026-06-07T10:00:00Z',
    isTrending: true,
    tags: ['Football', 'Lionel Messi', 'Cristiano Ronaldo', 'Feature'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Argentine_-_Portugal_-_Cristiano_Ronaldo.jpg/1280px-Argentine_-_Portugal_-_Cristiano_Ronaldo.jpg',
    imageAlt: 'Cristiano Ronaldo in action',
    imageCredit: 'Photo: Ludovic Péron / CC BY-SA 3.0 via Wikimedia Commons',
    summary:
      'For more than 15 years Lionel Messi and Cristiano Ronaldo shared the same summit — and pushed each other higher. A clear-eyed look at how their rivalry worked, what set them apart, and why the “who was better” debate misses the point.',
    body: `
      <p>No two athletes in any team sport have spent as long, or as evenly, at the very top as Lionel Messi and Cristiano Ronaldo. From roughly 2008 to 2018 they did not merely lead world football — they monopolised it, sharing all but one Ballon d'Or across a decade and turning every individual award, every Champions League night and every El Clásico into a referendum on which of them was the greater player. This is not another attempt to crown a winner. It is an attempt to explain <em>why</em> the rivalry was so unusually compelling, and what it actually tells us about two completely different ways of being great.</p>

      <h2>Two players who needed each other</h2>
      <p>The first thing to understand is that the rivalry was, in large part, manufactured by circumstance — and then sustained by genuine competitive obsession. Ronaldo's move from Manchester United to Real Madrid in 2009 placed him in the same league as a Barcelona side built around Messi. Suddenly the two best players alive met twice a season, often more, in the most-watched club fixture on earth. The proximity mattered. Each had a permanent, visible benchmark playing 600 kilometres up the motorway, and both have since admitted the other's numbers shaped their own standards.</p>
      <p>That feedback loop is the engine of the whole story. Ronaldo's goal tallies in Madrid — repeatedly clearing 50 in a season — were not normal even by elite standards, and it is hard to separate them from the fact that Messi was simultaneously rewriting Barcelona's record books. They dragged each other into statistical territory football had never seen, and may not see again.</p>

      <h2>Contrasting blueprints for greatness</h2>
      <p>What made the comparison endlessly arguable was that the two men were good at the game in almost opposite ways. Reducing them to a side-by-side helps:</p>
      <ul>
        <li><strong>Messi</strong> — low centre of gravity, impossibly tight close control, and a passing brain that turns him into a playmaker as much as a finisher. His genius is improvisational: he sees and executes things in real time that look pre-planned only in replay.</li>
        <li><strong>Ronaldo</strong> — taller, explosively athletic, two-footed and dominant in the air. His genius is engineered: a relentlessly trained, endlessly adapted goal machine who has reinvented his game — from flying winger to penalty-box predator — to keep scoring as his body changed.</li>
      </ul>
      <p>This is why the debate never resolves. They are not better and worse versions of the same thing; they are the two best examples of two different things. Asking who is better is a little like asking whether a chess grandmaster is better than a sprinter. The honest answer depends entirely on what you value.</p>

      <h2>The trophy ledger — and why it isn't a verdict</h2>
      <p>On silverware, the broad strokes are well known. Messi has won a record eight Ballons d'Or, four Champions Leagues with Barcelona, multiple league titles, the 2021 Copa América and — the trophy that reframed his entire career — the 2022 World Cup. Ronaldo has won five Ballons d'Or, five Champions Leagues across England, Spain and Italy, league titles in three different countries, Euro 2016 with Portugal, and stands as the all-time leading scorer in men's international football.</p>
      <p>People reach for these lists as if they settle the argument. They don't, for a simple reason: the two players' achievements are strong in different categories. Messi's case leans on creative dominance and the World Cup; Ronaldo's leans on goalscoring volume, versatility across leagues and international longevity. A ledger only "proves" a winner if you have already decided which column counts most — and that decision is the actual disagreement.</p>

      <h2>What separated them under pressure</h2>
      <p>One genuinely useful lens is how each man bent the biggest matches to his will. Ronaldo built a reputation as a knockout-stage specialist for Real Madrid, scoring in clusters during their run of Champions League titles and consistently delivering in single-leg, high-stakes games. Messi's defining big-game moments came later and more emotionally — carrying an Argentina side through the 2021 and 2022 international summers after years of falling agonisingly short. The shapes of their careers even rhyme here: Ronaldo front-loaded his trophies, Messi saved his most important one for nearly last.</p>

      <h2>The post-Europe chapter</h2>
      <p>The European phase closed within a year of itself. Ronaldo joined Saudi Arabia's Al-Nassr in early 2023; Messi moved to Inter Miami in Major League Soccer later that year. Plenty of observers read these moves as the end of the story. In practice they extended it — into a debate about legacy, commercial reach and how two players have reshaped leagues far from football's traditional centre. Even geographically separated, they remain the sport's default unit of comparison.</p>

      <h2>The verdict that actually matters</h2>
      <p>Here is the uncomfortable, freeing truth: there is no objective answer, and the search for one has always been the least interesting part of the rivalry. What made Messi and Ronaldo special was not that one of them "won" — it was that two athletes of historic ability spent fifteen years refusing to let the other rest. The rivalry was the prize. Anyone who watched it live witnessed something football had never produced before: not one generational talent, but two, peaking simultaneously and pulling each other beyond every previous ceiling. That, far more than any medal count, is the part worth remembering.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>How many Ballon d'Or awards do Messi and Ronaldo have?</h3>
      <p>Messi has won a record eight; Ronaldo has won five. Between them they dominated the award for well over a decade.</p>
      <h3>Did Messi and Ronaldo ever play together?</h3>
      <p>No. They were rivals throughout their European careers, most famously meeting in El Clásico while at Barcelona and Real Madrid.</p>
      <h3>Who has scored more career goals?</h3>
      <p>Ronaldo leads on total senior career goals, helped by his longevity and international scoring; Messi's tally is bolstered by his creative output and assists. Exact figures shift with every match they play.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>The rivalry was sustained by proximity — same league, twice-a-season meetings — and by genuine mutual obsession.</li>
        <li>Messi and Ronaldo represent two opposite models of greatness, which is precisely why no single metric crowns a winner.</li>
        <li>Their trophy hauls are strong in <em>different</em> categories, so the ledger reflects your priorities rather than settling the debate.</li>
        <li>The lasting value of the era was the competition itself — two historic talents peaking at once and dragging each other higher.</li>
      </ul>
    `,
  },
  {
    id: 'greatest-world-cup-goalscorers',
    sources: [
      {
        publisher: 'FIFA',
        title: 'How the FIFA World Cup 26 will work with 48 teams',
        url: 'https://www.fifa.com/en/articles/article-fifa-world-cup-2026-mexico-canada-usa-new-format-tournament-football-soccer',
        note: 'Official explanation of the 48-team format and round of 32',
      },
      {
        publisher: 'Wikipedia',
        title: 'List of FIFA World Cup top goalscorers',
        url: 'https://en.wikipedia.org/wiki/List_of_FIFA_World_Cup_top_goalscorers',
        note: 'All-time table including 2026, with match and tournament counts',
      },
      {
        publisher: 'NBC Sports',
        title: '2026 World Cup award winners: Golden Boot, Golden Ball, Best Young Player, Golden Glove',
        url: 'https://www.nbcsports.com/soccer/news/2026-world-cup-award-winners-golden-boot-golden-ball-best-young-player-golden-glove',
        note: 'Mbappé’s Golden Boot and the 2026 scoring race',
      },
      {
        publisher: 'theScore',
        title: 'England defeats France in 10-goal World Cup thriller to claim 3rd place',
        url: 'https://www.thescore.com/news/3567778',
        note: 'Match in which Mbappé took the all-time record',
      },
    ],
    title: 'The Greatest World Cup Goalscorers of All Time',
    category: 'football',
    categoryLabel: 'World Cup',
    authorId: 'elvis',
    publishedAt: '2026-06-06T10:00:00Z',
    updatedAt: '2026-10-18T09:00:00Z',
    isWorldCup: true,
    tags: ['World Cup', 'Records', 'History', 'Kylian Mbappé', 'Lionel Messi'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_-_Miroslav_Klose_01.JPG/1280px-FIFA_WC-qualification_2014_-_Austria_vs._Germany_2012-09-11_-_Miroslav_Klose_01.JPG',
    imageAlt: 'Miroslav Klose playing for Germany',
    imageCredit: 'Photo: Michael Kranewitter / CC BY-SA 3.0 via Wikimedia Commons',
    summary:
      'Kylian Mbappé now holds the World Cup scoring record with 22 goals, one ahead of Lionel Messi. Both passed Miroslav Klose’s 16 at the 2026 tournament.',
    body: `
      <p>Scoring at a World Cup writes a player into football folklore. Doing it repeatedly, across multiple tournaments, is what separates the legends from the rest. Here are the deadliest finishers in the history of the competition.</p>
      <p><strong>Update, 18 October 2026:</strong> this list was first published before the 2026 World Cup, when Miroslav Klose's 16 goals was the record. Kylian Mbappé and Lionel Messi both passed him during the tournament, and the article has been rewritten to reflect the new order.</p>
      <h2>The All-Time Leader: Kylian Mbappé (22)</h2>
      <p>France's Kylian Mbappé came into the 2026 tournament with 12 World Cup goals and left with <strong>22</strong>. His 10 goals in eight matches won him the Golden Boot for the second tournament running, which no player had done before. He took the record outright with two goals against England in the third-place play-off, which France lost 6–4. He has played 22 World Cup matches, one goal per game, across 2018, 2022 and 2026.</p>
      <h2>The Chasing Pack</h2>
      <ul>
        <li><strong>Lionel Messi (Argentina) — 21:</strong> he scored eight times in 2026 and led Argentina to the final. He announced his retirement from international football on 31 August 2026, so 21 is his final total.</li>
        <li><strong>Miroslav Klose (Germany) — 16:</strong> the record holder from 2014 until 2026, with goals across four tournaments from 2002 to 2014.</li>
        <li><strong>Ronaldo (Brazil) — 15:</strong> the original "R9", a two-time World Cup winner who held the record before Klose.</li>
        <li><strong>Gerd Müller (Germany) — 14:</strong> a ruthless poacher who set the bar at the 1970 and 1974 tournaments.</li>
        <li><strong>Just Fontaine (France) — 13:</strong> astonishingly, all in a single tournament (1958) — a single-edition record that still stands.</li>
        <li><strong>Pelé (Brazil) — 12:</strong> a three-time champion whose tally came largely as a teenager and young man.</li>
      </ul>
      <h2>Golden Boot vs All-Time Tally</h2>
      <p>It is worth distinguishing two things: the <strong>Golden Boot</strong> goes to the top scorer at a single tournament, while the all-time list rewards sustained excellence across many. Fontaine's 13 in one tournament is still the single-edition record. Mbappé's 10 in 2026 came close, but he needed eight matches to Fontaine's six.</p>
      <h2>Can Anyone Catch Mbappé?</h2>
      <p>Mbappé will be 31 at the 2030 World Cup, so he is well placed to add to his total. Messi, the only player within touching distance, has retired from international football. The next three names on the list, Klose, Ronaldo and Müller, are long retired.</p>
      <h2>Why the Record Stood So Long</h2>
      <p>Klose's 16 lasted 12 years. Reaching the summit requires more than finishing ability: it demands the longevity to appear at three or four World Cups and the form to score in each. Mbappé reached 22 in only three tournaments, which shows how unusual his record is.</p>
            <h2>What It Takes to Climb the List</h2>
      <p>Topping the all-time World Cup scoring charts is as much about endurance as finishing. A player must remain fit, in form and part of a qualifying nation across three or four tournaments spread over a dozen years or more. That requires avoiding serious injury at four-year intervals, maintaining peak sharpness deep into a career, and playing for a country good enough to keep reaching the finals. It is the combination of talent and longevity — not goals alone — that separates the record holders from the merely prolific.</p>
      <h2>A Changing Tournament</h2>
      <p>The nature of the competition has shifted over the decades, and that shapes the record books. Early World Cups involved fewer teams and fewer matches, so even the most lethal forwards had limited opportunities. As the tournament expanded and deep runs came to involve more games, later players gained more chances to add to their tallies. Comparing scorers across eras therefore means weighing not just ability but the very different structures they played within.</p>
      <h2>Poachers and Complete Forwards</h2>
      <p>The great World Cup scorers have arrived in different guises. Some were classic poachers — specialists in and around the six-yard box whose instinct for the right position turned half-chances into goals. Others were complete forwards who dropped deep, created for teammates and scored from range as well as close in. Both types populate the top of the list, a reminder that there is no single blueprint for scoring at the highest level; ruthless efficiency and all-round brilliance have each proved capable of piling up goals.</p>
      <h2>How Modern Formats Could Reshape the Records</h2>
      <p>The expansion of the World Cup to 48 teams from 2026 added a knockout round, so the teams that go furthest now play eight matches instead of seven. The first 48-team tournament showed the effect straight away: both Mbappé and Messi passed Klose's 16 in 2026, and both their teams played eight matches.</p>

      <h2>Frequently Asked Questions</h2>
      <h3>Who has scored the most World Cup goals ever?</h3>
      <p>Kylian Mbappé of France, with 22 goals. He passed Lionel Messi (21) at the 2026 tournament.</p>
      <h3>Who scored the most goals in a single World Cup?</h3>
      <p>Just Fontaine of France, with 13 at the 1958 tournament.</p>
      <h3>Who won the 2026 Golden Boot?</h3>
      <p>Kylian Mbappé, with 10 goals. He also won it in 2022, the first player to win it at consecutive tournaments.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>Mbappé (22) leads the all-time list, ahead of Messi (21) and Klose (16).</li>
        <li>Fontaine still holds the single-tournament record (13).</li>
        <li>Messi's total is final after his international retirement; Mbappé could add more in 2030.</li>
      </ul>
    `,
  },
  {
    id: 'messi-ronaldo-last-world-cup',
    sources: [
      {
        publisher: 'FIFA',
        title: 'Teams in the FIFA World Cup 2026: full 48-team list',
        url: 'https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/teams',
        note: 'Official list of qualified teams',
      },
      {
        publisher: 'FIFA',
        title: 'How the FIFA World Cup 26 will work with 48 teams',
        url: 'https://www.fifa.com/en/articles/article-fifa-world-cup-2026-mexico-canada-usa-new-format-tournament-football-soccer',
        note: 'Official explanation of the 48-team format and round of 32',
      },
      {
        publisher: 'CBS Sports',
        title: 'Lionel Messi announces international retirement: Argentina star won 2022 World Cup and was runner up in 2026',
        url: 'https://www.cbssports.com/soccer/news/lionel-messi-retirement-argentina-2022-world-cup-s-runner-2026/',
        note: 'Messi’s retirement announcement, 31 August 2026',
      },
      {
        publisher: 'NBC Bay Area',
        title: 'Spain vs Portugal: score and Cristiano Ronaldo’s World Cup exit',
        url: 'https://www.nbcbayarea.com/world-cup/spain-portugal-score-cristiano-ronaldo/4109553/',
        note: 'Portugal’s round-of-16 exit, 6 July 2026',
      },
    ],
    title: 'Could 2026 Be the Last World Cup for Messi and Ronaldo?',
    category: 'football',
    categoryLabel: 'World Cup',
    authorId: 'elvis',
    publishedAt: '2026-06-05T10:00:00Z',
    updatedAt: '2026-10-18T09:00:00Z',
    isWorldCup: true,
    tags: ['World Cup', 'Lionel Messi', 'Cristiano Ronaldo', 'Analysis'],
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/FWC_2018_-_Group_D_-_ARG_v_ISL_-_Messi_penalty_kick.jpg/1280px-FWC_2018_-_Group_D_-_ARG_v_ISL_-_Messi_penalty_kick.jpg',
    imageAlt: 'Lionel Messi taking a penalty for Argentina',
    imageCredit: 'Photo: Voltmetro / CC BY-SA 4.0 via Wikimedia Commons',
    summary:
      'Both icons are in the twilight of their careers. The 2026 World Cup could be the final tournament for two of the greatest players ever.',
    body: `
<p><strong>Update, 18 October 2026: yes, it was.</strong> Ronaldo became the first player to score at six World Cups, but Portugal went out in the round of 16, losing 1–0 to Spain on 6 July. He had said beforehand that 2026 would be his last World Cup. Messi reached the final and lost 1–0 to Spain after extra time on 19 July. On 31 August he announced his retirement from the Argentina national team. The original analysis, written before the tournament, follows.</p>
<p>The 2026 World Cup arrives at a poignant moment for football. It may be the last time supporters see Lionel Messi and Cristiano Ronaldo — the two players who defined a generation — grace the game's biggest stage. For more than fifteen years they set the standards by which everyone else was measured. Now, in the twilight of their careers, a final tournament together would feel like the closing of an era.</p>
<h2>The Age Factor</h2>
<p>Time is the one opponent neither man can beat indefinitely. By the time the tournament kicks off, Ronaldo will be 41 and Messi will be well into his late thirties. Sustaining elite international form at that age is extraordinarily rare; the physical demands of a summer World Cup, played in the heat of North America across long distances, would test even players half their age. That difficulty is exactly what lends every possible appearance a heightened sense of occasion.</p>
<p>Both have already defied the usual career arc. Where most greats fade quietly in their early thirties, Messi and Ronaldo have continued to influence matches years later — a testament to their professionalism, adaptability and sheer will.</p>
<h2>Two Different Stories, Two Different Stakes</h2>
<p>What makes the prospect so compelling is that the two men arrive with opposite motivations. Messi comes as a world champion, having finally lifted the trophy in 2022 to complete his collection. He has nothing left to prove and can play with the freedom of a man who has already written his ending.</p>
<p>Ronaldo's story is unfinished. The World Cup is the one major honour that has eluded him throughout a glittering career, and 2026 may represent his final chance to chase it. Those contrasting stakes — one seeking a fairytale farewell, the other a last shot at the only prize missing — make their respective campaigns fascinating for very different reasons.</p>
<h2>Life After Europe</h2>
<p>The pair's club journeys have already taken them beyond football's traditional centres. Ronaldo moved to Saudi Arabian football, while Messi joined Major League Soccer in the United States. Far from ending their stories, these moves extended them, keeping both players competitive and visible while reshaping the leagues they joined. That continued exposure means both could still arrive at a World Cup sharp and match-fit, rather than winding down.</p>
<h2>A Farewell to an Era</h2>
<p>Whatever unfolds on the pitch, 2026 feels like the final chapter of the Messi–Ronaldo age. For a generation of fans who grew up watching them trade Ballon d'Or awards, Champions League nights and records, it is a tournament to savour. Football rarely produces one generational talent at a time, let alone two who peaked simultaneously and pushed each other higher for well over a decade.</p>
<p>Even if their roles are reduced and their minutes limited, the mere presence of both at the same World Cup would be a fitting send-off — a chance for supporters everywhere to appreciate what may not come again for a very long time.</p>
<h2>Frequently Asked Questions</h2>
<h3>How old will Messi and Ronaldo be at the 2026 World Cup?</h3>
<p>Ronaldo will be 41, and Messi will be in his late thirties — ages at which competing at the top of international football is exceptionally rare.</p>
<h3>Has Messi won the World Cup?</h3>
<p>Yes. He captained Argentina to victory in 2022, completing his set of major honours. Ronaldo has never won the tournament.</p>
<h3>Where do Messi and Ronaldo play their club football now?</h3>
<p>Messi plays in Major League Soccer in the United States, while Ronaldo plays in Saudi Arabia.</p>
<h3>How did Messi and Ronaldo do at the 2026 World Cup?</h3>
<p>Messi's Argentina lost the final to Spain, and Ronaldo's Portugal lost to Spain in the round of 16. Messi has since retired from international football.</p>
<h2>Key Takeaways</h2>
<ul>
<li>2026 was the final World Cup for both Lionel Messi and Cristiano Ronaldo, and Spain ended both of their campaigns.</li>
<li>Their ages make sustained elite form a genuine challenge, adding to the sense of occasion.</li>
<li>Messi arrives as a world champion with nothing to prove; Ronaldo still chases his one missing prize.</li>
<li>For a generation of fans, the tournament marks the closing of a defining football era.</li>
</ul>
<p><em>This article is analysis and opinion.</em></p>
      `,
  },
];

export const LOCAL_ARTICLES: Article[] = RAW.map(build);
