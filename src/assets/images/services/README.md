# Service page header art

Service page headers are a drawn, animated desk scene (src/components/ServiceHero.astro),
so they need no image. An illustration here is used as the page's **social sharing image**
(what shows when the page is shared on Facebook, Nextdoor or in a text). Drop a JPG named
after the service id in this folder and the page uses it automatically.

| File | Page | Now showing |
| --- | --- | --- |
| `computer-repair.jpg` | Computer and laptop repair | icon placeholder |
| `slow-computer.jpg` | Slow-computer tune-ups | icon placeholder |
| `virus-removal.jpg` | Virus and malware removal | existing night-deck scene |
| `new-computer.jpg` | New computer setup | icon placeholder |
| `wifi.jpg` | Wi-Fi and router help | existing Wi-Fi scene |
| `printers.jpg` | Printers and scanners | icon placeholder |
| `tv-streaming.jpg` | Smart TV and streaming | existing game-day scene |
| `email-accounts.jpg` | Email and accounts | icon placeholder |
| `phones-tablets.jpg` | Phones and tablets | icon placeholder |
| `smart-devices.jpg` | Smart device installation | icon placeholder |

**Size:** 1200 × 630 or larger at that shape (1.91:1), people and device in the middle.

## Gemini prompts

Attach `src/assets/images/owner-full-body.png` and `in-home-wifi-setup.jpg` as references
so the technician and the style match the rest of the site. Start every prompt with the
style block, then add the scene.

**Style block (paste first, every time):**

> Clean cartoon illustration in the exact style of the attached reference: confident dark
> outlines, flat colours with soft shading, warm Florida light. The technician is the man in
> the reference: dark hair, glasses, teal polo shirt, khaki trousers, grey sneakers,
> friendly and calm. Residents are active, stylish adults over 55, shown as capable, independent
> and cheerful, never frail or confused. Setting: a bright, tidy, fictional Central Florida home:
> tile floors, ceiling fan, sliding glass doors to a lanai, golf course or pond visible outside,
> perhaps a golf cart or pickleball paddles. No beaches. No text, signs, logos or brand names
> anywhere, and no recognizable real buildings, town squares or landmarks. wide landscape,
> 1200 × 630, main subjects in the centre.

**computer-repair.jpg**
> The technician sits at a home-office desk beside a resident, pointing at a desktop computer
> whose screen now shows a calm, plain blue desktop with a green check mark. An open laptop
> beside it shows a small progress bar. The resident smiles with relief, holding a coffee mug.

**slow-computer.jpg**
> At the kitchen table, a resident watches a laptop that shows a speedometer-style gauge
> swinging from red to green, with little motion lines suggesting speed. The technician leans
> in, giving a thumbs up. A tablet and reading glasses sit on the table.

**new-computer.jpg**
> Living room: an opened computer box with packing foam on the floor, a shiny new laptop on
> the coffee table. A thin glowing arc of photo thumbnails and document icons flows from an
> old laptop to the new one. The technician sets things up while a couple looks on, pleased.

**printers.jpg**
> Den with a printer on a sideboard, a page of a colourful family photo sliding out. A
> resident holds a tablet towards the printer, delighted. The technician stands beside it.

**email-accounts.jpg**
> On the lanai, a resident holds a phone showing a simple padlock with a green check. A
> laptop on the table shows an envelope icon. The technician sits beside her, explaining.
> Palm trees and a pond in the background.

**phones-tablets.jpg**
> Two phones side by side on a table, an old one and a new one, with a glowing stream of tiny
> photo, contact and app icons moving from old to new. A resident holds a tablet; the
> technician gestures at the phones. Golf course visible through the window.

**smart-devices.jpg**
> Front door of a Florida stucco home with a terracotta tile roof. The technician mounts a
> video doorbell beside the door. The resident stands in the doorway looking at her phone,
> which shows a camera view of the front path. A golf cart sits in the driveway.

## Location page

`/service-area/` uses a drawn postcard map (no image needed). If you want
a page-specific sharing image later, the same style block plus:

> Wide cartoon of a fictional Central Florida neighborhood with palm-lined streets, golf carts,
> a golf course and a lake, with the technician walking up to a front door. No real town
> squares, signs or landmarks. 1200 × 630.
