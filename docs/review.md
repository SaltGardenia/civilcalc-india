# Review one worked example

A useful first contribution can be as small as one calculation. No installation is required. Choose a row and work it out separately before revealing the app's answer. Use your own units and check their conversion. The first column links directly to the example.

| Calculator | A question to check |
| --- | --- |
| [Concrete](https://homeauraconstruction.github.io/civilcalc-india/#examples/concrete) | Does changing waste affect wet volume or only the ingredients? |
| [Construction cost](https://homeauraconstruction.github.io/civilcalc-india/#examples/cost) | Is the contingency applied once after converting to square feet? |
| [Brickwork](https://homeauraconstruction.github.io/civilcalc-india/#examples/brick) | How does a joint on each axis change the number of modules? |
| [Steel](https://homeauraconstruction.github.io/civilcalc-india/#examples/steel) | Does the result agree with the nominal cylindrical volume and density? |
| [Bar bending schedule](https://homeauraconstruction.github.io/civilcalc-india/#examples/bbs) | What do a quarter-circle and a half-circle of different radii add to the straight length? |
| [Stirrups](https://homeauraconstruction.github.io/civilcalc-india/#examples/stirrup) | Are straight tails and bend arcs counted just once? |
| [Plaster](https://homeauraconstruction.github.io/civilcalc-india/#examples/plaster) | Can you reproduce wet mortar volume before dry allowances? |
| [Paint](https://homeauraconstruction.github.io/civilcalc-india/#examples/paint) | Does 5% wastage apply to the net litres for both coats? |
| [Slope](https://homeauraconstruction.github.io/civilcalc-india/#examples/slope) | Does percentage fall match the drop computed in millimetres? |

[Share your calculation](https://github.com/homeauraconstruction/civilcalc-india/issues/new?template=calculation-check.yml) even if it agrees. Please include the arithmetic. Use fictional quantities and explain any software or AI assistance. An automated test passing does not establish independent review. The examples were prepared with Codex assistance. Track human reviews in [issue 4](https://github.com/homeauraconstruction/civilcalc-india/issues/4).

## Compare your hand result

Enter an optional answer using the specified unit. For Indian rupee amounts the form accepts both 20,90,000 and 2,090,000. Use whole numbers for brick counts. The displayed difference uses each value rounded to six decimal places. An agreement at this precision only checks the numbers for that case. It cannot validate an engineering assumption or design.

For the mixed-radius example, entering 1.25 m gives a result 0.001327 m below the displayed calculation. Check whether your rounding explains the difference. Expand **Prepare a review note** and copy it into the comparison field on GitHub. Add your own steps separately, including how you obtained the result. The app does not save the number in project storage or include it in links.

<img src="example.png" width="320" alt="Worked bar calculation showing a difference from a sample hand result">

## हिन्दी शब्दावली की समीक्षा

किसी उदाहरण में **हिन्दी** चुनें। जिस शब्द में बदलाव चाहिए, उसका अंग्रेज़ी नाम, मौजूदा हिन्दी शब्द और अपना सुझाव [यहाँ लिखें](https://github.com/homeauraconstruction/civilcalc-india/issues/3)। यदि सम्भव हो तो बताएँ कि उस शब्द का इस्तेमाल साइट पर कैसे होता है। किसी ग्राहक या परियोजना की निजी जानकारी साझा न करें।

The optional labels are a draft glossary. Reviewers can propose one term with the calculator name, current and suggested wording and a short explanation. The English calculator and exports remain the reference interface.

## For maintainers

Reproduce each submission with the same units, record relevant allowances and check whether rounding explains the gap. Distinguish a numerical bug from a different estimating assumption. Link the review to a regression test and response. Ask before crediting a reviewer by name. Keep unreviewed examples marked as such.
