# How far has Mexico come toward gender equality?

Brenda Jocelyn Sanchez Mendoza

## Goal

For this milestone, I added two ways for readers to explore the data behind the visual story I presented earlier. In **Explore the gap**, readers can select an age group and education level and switch between women’s and men’s perspectives to compare earnings, labor force participation, and caregiving. In the interactive map, they can hover over a state to see the two participation rates behind its color.

My broader goal is still to show where gender gaps in Mexico have narrowed and where they persist. Since the proposal, I shifted the main interaction from comparing wage gaps across years to exploring how gaps differ across groups. The static story gives readers the context for those comparisons, including the progress women have made in higher education and the unequal distribution of unpaid care.


## Data Challenges

Both interactions use real INEGI data. The main challenge in the explorer is making it clear which selection affects which result. Education changes the earnings comparison from the ENOE, age changes the labor force participation comparison from the 2025 Intercensal Survey, and caregiving uses national rates from ENASIC 2022. The comparisons therefore describe different populations and years, even when they appear together on one screen. I added a short explanation beneath the controls and put the survey details in an expandable note.


## Walk Through

1. Open [Explore the gap](../static-viz/explore.html) and select **Woman**, **University**, and **ages 30–59**. The earnings card shows that women earn **17% less** on average than men at the same education level.

    ![Women’s perspective with University selected](../milestones-interactive/images/woman.png)

2. Click **Switch perspective**. The highlight moves to men, and the card shows **20% more**. The two income figures stay the same. The percentage changes because the comparison uses a different reference group.

   ![Men’s perspective after clicking Switch perspective](../milestones-interactive/images/switch_perspective.png)

3. Change the age group to see the labor force participation card update. Earnings still reflect the selected education level, and the caregiving grids continue to show the national rates.

4. Return to [The story](../static-viz/index.html) and hover over **Zacatecas** on the map. The pop-up shows **47.3% for women**, **92.1% for men**, and a gap of **−44.9 percentage points**.

   ![State pop-up showing women’s and men’s labor force participation rates](../milestones-interactive/images/map.png)


## Questions

1. Do the profile explorer and the interactive state map provide enough interactivity for the final project? My original proposal focused on how Mexico’s gender wage gap has changed over time. Would adding a short interactive chart that lets readers compare the gap across years complement the current explorer, or would you recommend keeping the project focused on the existing interactions?
