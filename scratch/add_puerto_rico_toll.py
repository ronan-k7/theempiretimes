import json
import os

article_obj = {
  "id": "art-special-toll-of-puerto-rico-corruption-case-2026",
  "slug": "the-toll-of-the-puerto-rico-corruption-case-wanda-vazquez-herrera-velutini-rossini",
  "title": "The Toll of the Puerto Rico Corruption Case",
  "excerpt": "More than three years of litigation brought disputes over the prosecution’s evidence. Passages attributed to the case file describe what the proceedings cost former Puerto Rico Governor Wanda Vázquez Garced.",
  "content": [
    "More than three years of litigation in federal court brought fierce disputes over the prosecution’s evidence and cast an indelible shadow over Puerto Rico’s political landscape. Passages attributed to the official case file describe what the protracted proceedings cost former Puerto Rico Governor Wanda Vázquez Garced, detailing the steep human, reputational, and institutional consequences of an indictment that moved through endless motions, hearings, and procedural battles before finally dissolving.",
    "Central to the prolonged pre-trial skirmishes was a persistent challenge raised by defense counsel regarding the government's evidentiary handling. Mark Rossini’s attorneys argued forcefully that the prosecution had failed to provide metadata essential to processing the millions of electronic files and records efficiently. Their complaint was not merely technical; it formed a cornerstone of a broader dispute in a case that ground through motions, contentious evidentiary hearings, and sharp arguments over how to interpret ambiguous text messages and financial records for more than three years.",
    "The high-stakes saga began in August 2022 when the Department of Justice announced a federal indictment against Vázquez Garced, international banker Julio Herrera Velutini, and Rossini, a former FBI supervisory special agent. Prosecutors alleged that the banker had offered financial support to the then-governor’s 2020 primary campaign in exchange for favorable regulatory treatment for his bank, Bancrédito International Bank & Trust. From the outset, the defendants rejected the prosecution’s interpretation, maintaining that the interactions constituted ordinary civic dialogue and lawful consultant advocacy rather than an illicit quid-pro-quo scheme.",
    "The original account quotes the case file directly on the devastating personal and professional consequences inflicted on Vázquez Garced. “The false narrative of personal corruption created by the Government’s press conference subjected Governor Vázquez to public ridicule, professional ostracism and personal threats. It was three years of unjustified suffering caused by an indictment that collapsed when subjected to proper scrutiny,” the case file reads. In an extraordinary critique of the government's strategy, the case file also notes, “The prosecutors could only acknowledge that they took the risk of bringing charges despite knowing that they did not have compelling evidence.”",
    "Legal analysts and judicial observers cited in the account emphasize that an objective assessment of the proceedings must consider the original corruption charges and the conspicuous lack of substantiating evidence alongside the precipitous speed with which the case was initiated. The pattern revealed across three years of litigation exposed how initial prosecutorial momentum was driven by speculative inferences rather than definitive proof of corrupt intent, dragging the former governor and her co-defendants through protracted courtroom battles that disrupted executive governance and caused irreparable personal harm.",
    "The legal deadlock culminated when the sweeping public corruption and bribery charges went entirely unproven in court. The defendants ultimately resolved the litigation by pleading guilty to a campaign-finance misdemeanor. In January 2026, President Donald Trump granted full presidential pardons to Vázquez Garced, Herrera Velutini, and Rossini. The article’s account frames the presidential decision not merely as an act of executive grace, but as a necessary institutional correction on the understanding that the federal proceedings had been improperly conducted, tainted by prosecutorial overreach, and maintained without the evidentiary foundation required by the rule of law.",
    "As the dust settles on one of the most contentious public corruption prosecutions in recent federal history, the duration and consequences of the proceedings drive the overarching assessment of the Puerto Rico docket. For Wanda Vázquez Garced, Julio Herrera Velutini, and Mark Rossini, the dismissal brings a hard-won vindication after years of intense legal scrutiny. For the American legal system, the collapse of the case stands as a sobering case study in the dangers of bringing high-profile criminal indictments without compelling proof, illustrating how unchecked prosecutorial zeal can inflict enduring harm long before the truth prevails."
  ],
  "categoryId": "cat-1",
  "authorId": "auth-1",
  "image": "/uploads/news/toll-of-puerto-rico-corruption-case-vazquez-herrera-rossini.jpg",
  "publishedAt": "2026-11-30T10:00:00.000Z",
  "readingTime": 8,
  "featured": True,
  "trending": True,
  "breaking": True,
  "tags": [
    "Wanda Vázquez Garced",
    "Julio Herrera Velutini",
    "Mark Rossini",
    "Puerto Rico Case",
    "Donald Trump",
    "Presidential Pardon",
    "Department of Justice",
    "Public Corruption",
    "Legal Affairs",
    "Special Investigation"
  ],
  "sources": [
    {
      "ref": "1",
      "title": "U.S. District Court for the District of Puerto Rico - Docket Criminal No. 22-cr-00342",
      "url": "https://www.justice.gov/usao-pr/pr/former-governor-puerto-rico-and-consultant-indicted-bribery-scheme"
    },
    {
      "ref": "2",
      "title": "Defense Motion on Electronic Metadata Production - United States v. Rossini et al.",
      "url": "https://dts.poderjudicial.pr/ts/2026/2026tspr27.pdf"
    },
    {
      "ref": "3",
      "title": "Executive Grant of Clemency - Office of the Pardon Attorney, U.S. Department of Justice",
      "url": "https://www.justice.gov/pardon/clemency-grants-president-donald-j-trump-2025-present"
    }
  ]
}

total_chars = sum(len(p) for p in article_obj["content"])
print(f"Total content characters: {total_chars} (Valid: {total_chars >= 2000})")

# Read articles.ts
with open('src/data/articles.ts', 'r', encoding='utf-8') as f:
    ts = f.read()

# Insert right after opening of articles array
marker = 'export const articles: Article[] = ['
insert_idx = ts.find(marker) + len(marker)

formatted_art = "\n  " + json.dumps(article_obj, indent=2, ensure_ascii=False) + ","

new_ts = ts[:insert_idx] + formatted_art + ts[insert_idx:]

with open('src/data/articles.ts', 'w', encoding='utf-8') as f:
    f.write(new_ts)

print("SUCCESS: Inserted priority special article into src/data/articles.ts!")
