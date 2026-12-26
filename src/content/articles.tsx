import Link from "next/link"

export function EhoInspections() {
  return (
    <>
      <p>An environmental health officer can visit at any reasonable time, and usually won’t tell you first. How often they come depends on risk: the higher the risk your business poses, the more often you’ll see them.</p>
      <p>You can’t prepare for a date you don’t know. You can run the kitchen so the date doesn’t matter.</p>

      <h2>The three things they score</h2>
      <p>In England, Wales and Northern Ireland, your food hygiene rating from 0 to 5 comes from three areas. Lower scores are better in each one, and your weakest area limits the rating you can get.</p>
      <ol>
        <li><strong>How food is handled.</strong> Preparation, cooking, reheating, cooling and storage. Officers watch what people do, not only what the paperwork says.</li>
        <li><strong>The condition of the premises.</strong> Cleanliness, layout, light, ventilation, pest control, and whether equipment is in good repair.</li>
        <li><strong>How food safety is managed.</strong> Whether you have a system, whether staff understand it, and whether your records show it being followed.</li>
      </ol>
      <p>A spotless kitchen with no records can still lose marks in the third area. That is the part operators most often underestimate.</p>
      <p>Scotland runs a separate scheme, the Food Hygiene Information Scheme, where the results are Pass or Improvement Required.</p>

      <h2>What to have to hand</h2>
      <ul>
        <li>Your food safety management system: a HACCP plan, or a Safer Food, Better Business pack for smaller sites.</li>
        <li>Temperature records for fridges, freezers, cooking and hot holding.</li>
        <li>Cleaning schedules and opening and closing checks.</li>
        <li>Allergen information for every dish on today’s menu.</li>
        <li>Staff training records.</li>
        <li>Supplier details and delivery checks.</li>
        <li>A note of anything that went wrong and what you did about it.</li>
      </ul>
      <p>That last one matters. A log with no problems in it for a year looks less believable than one with a warm fridge, a time, and a fix.</p>

      <h2>On the day</h2>
      <p>Whoever is in charge should be able to find those records without phoning head office. Walk round with the officer, answer what you’re asked, and take notes. If something can be fixed on the spot, fix it.</p>

      <h2>If you disagree with the rating</h2>
      <p>Talk to the officer first. After that you have three options:</p>
      <ul>
        <li><strong>Appeal</strong> if you think the rating was wrong on the day. There’s a deadline, commonly 21 days, so check your letter.</li>
        <li><strong>Ask for a revisit</strong> once you’ve made the improvements. Many councils charge for this, and the new rating can go up, down or stay the same.</li>
        <li><strong>Use your right to reply</strong> to publish a short explanation next to your rating.</li>
      </ul>
    </>
  )
}

export function NatashasLaw() {
  return (
    <>
      <p>Natasha’s Law is named after Natasha Ednan-Laperouse, who died in 2016 after eating a baguette containing sesame that wasn’t declared on the packaging. Since 1 October 2021, food that is prepacked for direct sale has needed a full ingredients label across the UK.</p>

      <h2>What counts as prepacked for direct sale</h2>
      <p>Food is “prepacked for direct sale”, or PPDS, when all of these are true:</p>
      <ul>
        <li>It’s in packaging.</li>
        <li>It was packed before the customer chose or ordered it.</li>
        <li>It’s sold from the place it was packed, or by the same business from a movable or temporary stall.</li>
      </ul>
      <table>
        <thead><tr><th scope="col">Example</th><th scope="col">PPDS?</th></tr></thead>
        <tbody>
          <tr><td>Sandwiches wrapped in the morning and put in your display fridge</td><td><strong>Yes</strong></td></tr>
          <tr><td>Salad pots filled on site for customers to pick up</td><td><strong>Yes</strong></td></tr>
          <tr><td>A burger boxed after the customer orders it</td><td>No</td></tr>
          <tr><td>A plated meal in the restaurant</td><td>No</td></tr>
          <tr><td>Wraps bought in, already packed, from another company</td><td>No. They need full prepacked labelling</td></tr>
        </tbody>
      </table>
      <p>“No” doesn’t mean no allergen duty. You still have to give customers accurate information about the 14 allergens in anything you serve.</p>

      <h2>What goes on the label</h2>
      <ol>
        <li>The name of the food.</li>
        <li>A full ingredients list.</li>
        <li>The 14 allergens emphasised every time they appear in that list, in bold, capitals, underlining or a contrasting colour.</li>
      </ol>
      <p>A “contains nuts” sticker on its own isn’t enough. Customers need the whole list.</p>

      <h2>Where kitchens slip up</h2>
      <ul>
        <li><strong>A swapped ingredient.</strong> The usual mayonnaise is out of stock, the substitute has mustard in it, and the label doesn’t change.</li>
        <li><strong>Ingredients inside ingredients.</strong> Soy sauce usually contains wheat. Pesto usually contains milk and nuts. Compound ingredients need breaking down.</li>
        <li><strong>One site doing its own thing.</strong> A local special with no entry in the allergen matrix.</li>
        <li><strong>Handwriting.</strong> Labels written during a rush lose the emphasis, or the ink.</li>
      </ul>
      <p>The fix for all four is the same: keep one source for each recipe, and print every label from it.</p>
      <p>The Food Standards Agency has <a href="https://www.gov.uk/government/publications/labelling-guidance-for-prepacked-for-direct-sale-ppds-food-products">detailed labelling guidance</a>, including the exceptions.</p>
    </>
  )
}

export function Haccp() {
  return (
    <>
      <p>HACCP stands for hazard analysis and critical control points. It sounds like something for factories. In a restaurant it means knowing what could make someone ill, deciding where you’ll stop it, and being able to show that you did.</p>
      <p>It’s also the law. Food businesses must have a permanent procedure based on HACCP principles, along with records that suit the size and nature of the business. Smaller kitchens often meet this with the FSA’s Safer Food, Better Business pack.</p>

      <h2>The seven principles, in a kitchen</h2>
      <ol>
        <li><strong>Find the hazards.</strong> Bacteria in raw chicken. Sesame in a dressing. Glass near the prep bench.</li>
        <li><strong>Find the critical control points.</strong> The steps where you can stop the hazard, such as cooking, chilling and hot holding.</li>
        <li><strong>Set limits.</strong> Chicken reaches 70°C at its core for two minutes. The fridge stays at 8°C or below, and ideally at 5°C.</li>
        <li><strong>Monitor.</strong> Decide who checks, how, and how often.</li>
        <li><strong>Decide what happens when it fails.</strong> Cook it longer. Move the stock. Throw it away.</li>
        <li><strong>Verify.</strong> Calibrate the probe. Read back through the logs. Check that the plan works in practice.</li>
        <li><strong>Keep records.</strong> Write down enough to prove the other six.</li>
      </ol>
      <p>Review the plan when anything changes: a new dish, new equipment, a new supplier.</p>

      <h2>Where paper lets you down</h2>
      <p>Most kitchens do the checks. The records are what go wrong.</p>
      <ul>
        <li>Readings get filled in at the end of a shift, from memory.</li>
        <li>Nobody notices a missed check until the folder is opened.</li>
        <li>The sheet says 3°C every day, because that’s what it said yesterday.</li>
        <li>The folder is at the site, and you aren’t.</li>
      </ul>
      <p>This matters beyond inspections. Under the Food Safety Act 1990 you can defend yourself by showing you took all reasonable precautions and exercised all due diligence. A log written after the fact is weak evidence.</p>

      <h2>What digital changes, and what it doesn’t</h2>
      <p>A digital record gets its name and time when the check happens. A missed one shows up the same morning. You can read it from another town.</p>
      <p>It won’t write your HACCP plan for you or cook the chicken. If the plan is wrong, you’ll have a tidy record of the wrong thing. Get the plan right first.</p>
    </>
  )
}

export function SensorsVsManual() {
  return (
    <>
      <p>Checking the fridges twice a day is a sound habit. It’s also two glances in 24 hours. If a compressor fails just after the evening check, nobody finds out until morning.</p>

      <h2>Side by side</h2>
      <table>
        <thead><tr><th scope="col">What to compare</th><th scope="col">Manual check</th><th scope="col">Bluetooth sensor</th></tr></thead>
        <tbody>
          <tr><th scope="row">When it looks</th><td>When someone remembers</td><td>All day and all night</td></tr>
          <tr><th scope="row">Overnight failure</th><td>Found in the morning</td><td>Alert as it happens</td></tr>
          <tr><th scope="row">The record</th><td>Written by hand</td><td>Logged automatically</td></tr>
          <tr><th scope="row">Spots a split door seal</th><td>Yes, if you look</td><td>Only once it gets warm</td></tr>
          <tr><th scope="row">Checks the food itself</th><td>Yes, with a probe</td><td>No, it reads the air around it</td></tr>
          <tr><th scope="row">Can fail quietly</th><td>Yes, by being skipped</td><td>Yes, if a battery dies and nobody’s told</td></tr>
        </tbody>
      </table>

      <h2>What still needs a person</h2>
      <ul>
        <li>Core temperatures when cooking and reheating.</li>
        <li>Hot holding, at 63°C or above.</li>
        <li>Deliveries at the back door.</li>
        <li>Calibrating the probe. In iced water it should read between -1°C and 1°C, and in boiling water between 99°C and 101°C.</li>
      </ul>

      <h2>Setting limits that help</h2>
      <p>In England, Wales and Northern Ireland, chilled food has to be kept at 8°C or below. The Food Standards Agency suggests setting fridges to 5°C or below, which gives you some room.</p>
      <p>Set your alert nearer to 5°C than 8°C. You want to hear about it while there’s still time to act. Allow for busy periods too, because a fridge door in service opens constantly, and an alert that goes off every lunchtime soon gets ignored.</p>

      <h2>Our advice</h2>
      <p>Let sensors watch the fridges and freezers, and keep people for the checks that need hands and judgement. That’s the split <Link href="/features#temperatures">Potato Master is built around</Link>.</p>
    </>
  )
}

export function MultiSite() {
  return (
    <>
      <p>One restaurant can run on a good head chef and a folder. Three can’t. The problems that show up as a group grows are predictable.</p>

      <h2>1. Every site does it differently</h2>
      <p>One kitchen probes every delivery, and another probes when it’s quiet. Both think they’re following the procedure. Write one set of routines, then let sites add to it but not take away.</p>

      <h2>2. Records go missing</h2>
      <p>Folders get wet, get filed, or go home in someone’s bag. If a record can only be read at the site, you’re trusting that it exists.</p>

      <h2>3. New starters learn from whoever is on shift</h2>
      <p>With high turnover, habits spread faster than training. Put the instruction inside the check itself, so the right way is the one in front of them.</p>

      <h2>4. You find out too late</h2>
      <p>A missed check on Tuesday is a quick phone call. The same check missed for six weeks is a pattern an inspector will find before you do.</p>

      <h2>5. Every visit feels like an exam</h2>
      <p>If an inspection means a frantic week of paperwork, the paperwork isn’t doing its job for the rest of the year. <Link href="/blog/what-eho-inspectors-look-for">Here’s what officers score</Link>.</p>

      <h2>The thing they share</h2>
      <p>In all five, the information exists somewhere, but not where the person responsible can see it. The chef knows the fridge is struggling. The folder knows the check was missed. You don’t.</p>
      <p>So before you buy anything, ourselves included, ask one question: if a check was missed at your furthest site this morning, how and when would you find out? If the answer is “when I next visit”, start there.</p>
    </>
  )
}

export function PaperToDigital() {
  return (
    <>
      <p>Going paperless fails when it’s treated as a software project. It’s a change to how a kitchen starts and ends its day, so plan it that way.</p>

      <h2>1. Tidy the paper first</h2>
      <p>Lay out every sheet you use now. Some will be duplicates, and some will record things nobody reads. Keep what your HACCP plan needs and drop the rest. Copying a bad form onto a screen gives you a bad form on a screen.</p>

      <h2>2. Start with one site</h2>
      <p>Choose a kitchen with a manager who’ll tell you what’s wrong with it. Your best site will make anything look good.</p>

      <h2>3. Put the screen where the work is</h2>
      <p>A tablet in the office won’t get used. Mount it near the pass or the walk-in, somewhere it can be charged and wiped down.</p>

      <h2>4. Run both for a short, fixed time</h2>
      <p>A week or two of paper and digital together shows you what you’ve missed. Set the end date at the start. Doing everything twice wears people out.</p>

      <h2>5. Show people what’s in it for them</h2>
      <p>For a chef, the benefit isn’t compliance. It’s not writing down fridge temperatures, not hand-lettering labels, and not getting blamed for a sheet someone else forgot.</p>

      <h2>6. Look at it every day for the first month</h2>
      <p>If a check is missed and nobody says anything, the team learns that it doesn’t matter. A quick message the same morning teaches the opposite.</p>

      <h2>7. Keep the old records</h2>
      <p>Don’t bin the folders on day one. Decide how long you need to keep past records, using your own HACCP plan and advice from your local authority, then store them where the site manager can reach them.</p>

      <h2>Then do the next site</h2>
      <p>Take the routines you’ve fixed, not the ones you started with. Ask the first site’s manager to help introduce it. People listen to someone who has worked a Saturday night with it.</p>
    </>
  )
}
