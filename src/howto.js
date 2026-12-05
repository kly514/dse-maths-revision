/* ===================================================================
   HOW TO ADD QUESTIONS (next batches)
   Paste new blocks like this just above this note:

   QUESTION_BANK.push({
     id:'2024-P1-Q1', year:2024, paper:1, section:'A1', no:1, marks:3,   // section: A1 | A2 | B | MC
     title:'Short title', topic:'Laws of Indices', qtype:['Short calculation'],
     concepts:['laws of indices'],
     question:R`Question text with $\LaTeX$ ...`,
     steps:[
       {part:'a', title:'Step title', marks:'1M', try:R`Prompt for the student`, ans:189,   // ans optional (auto-check)
        body:R`Working ... [[1M]] ... [[1A]]`, why:R`Concept deep-dive`, concepts:['...'], traps:['sign'], hl:'tag-for-visual'}
     ],
     mistakes:[{t:R`Common mistake`, tags:['sign']}],
     alt:R`Alternative method (optional)`,
     formulae:[R`$a^2-b^2=(a+b)(a-b)$`],          // optional key-formula card
     visualTitle:'...', visual(host,{Plot,UI,Three3D}){ ... return {onStep(i,hl){...}} }   // optional
   });
   For Paper 2 MC use paper:2, section:'MC', and put the options in `question`.
   =================================================================== */
