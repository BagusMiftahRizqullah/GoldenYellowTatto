const fs = require('fs');
const pdf = require('pdf-parse');

let dataBuffer = fs.readFileSync('/Users/bagusmiftahrizqullah/Documents/GoldenYelloTatto/Golden_Yellow_Tattoo_Website_Design_Brief_v2.pdf');

pdf(dataBuffer).then(function(data) {
    console.log(data.text);
}).catch(err => {
    console.error("Error parsing PDF:", err);
});
