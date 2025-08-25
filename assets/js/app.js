var cl = console.log;

// How many characters are in the string "JavaScript"?

let s1 = "JavaScript";
let r1 = s1.length;
let p1 = document.getElementById("p1").innerHTML=r1;


// What letter is at position 4 in "OpenAI"
 
 let s2 = "OpenAI";
 let r2 = s2.charAt(4);
 let p2 = document.getElementById("p2").innerHTML=r2;



// Does "Hello world" begin with "Hello"?

let s3 = "Hello World";
let r3 = s3.startsWith("Hello");
let p3 = document.getElementById("p3").innerHTML=r3;


// Convert the string "hello" entirely to uppercase letters. What is the result?

let s4 = "hello";
let r4 = s4.toUpperCase();
let p4 = document.getElementById("p4").innerHTML=r4;


// Remove any spaces before or after " Hello ". What remains?

let s5 = " Hello ";
let r5 = s5.trim();
let p5 = document.getElementById("p5").innerHTML=r5;


// Find the position of the first "a" in "banana". What is the index?

let s6 = "banana";
let r6 = s6.indexOf("a");
let p6 = document.getElementById("p6").innerHTML=r6;


// Check if "JavaScript" contains the word "Script". Is it true or false?

let s7 = "JavaScript";
let r7 = s7.includes("Script");
let p7 = document.getElementById("p7").innerHTML=r7;


// Repeat the word "repeat" three times in a row without spaces. What do you get?

let s8 = "repeat";
let r8 = s8.repeat(3);
let p8 = document.getElementById("p8").innerHTML=r8;


// What letter is at the third position in "apple"?

let s9 = "apple";
let r9 = s9.charAt(3);
let p9 = document.getElementById("p9").innerHTML=r9;


// Change all letters in "Bat" to lowercase. What is the output?

let s10 = "Bat";
let r10 = s10.toLowerCase();
let p10 = document.getElementById("p10").innerHTML=r10;


// Break "apple,banana,grape" into parts wherever there is a comma. What array do you get?

let s11 = "apple,banana,grape";
let r11 = s11.split(" ");
let p11 = document.getElementById("p11").innerHTML=r11;


// Remove spaces from either end of " JavaScript " and then change all letters to lowercase.What is the result?

let s12 = " JavaScript ";
let r12 = s12.trimEnd().toLowerCase();
let p12 = document.getElementById("p12").innerHTML=r12;


// Find where "ss" first appears in "Mississippi". What is the position?

let s13 = "Mississippi";
let r13 = s13.indexOf("ss");
let p13 = document.getElementById("p13").innerHTML=r13;


// Extract letters from position 3 up to but not including position 6 in "Programming". Whichletters?

let s14 = "Programming";
let r14 = s14.slice(3,6);
let p14 = document.getElementById("p14").innerHTML=r14;


// Does "hello world" begin with "wor"? Answer true or false.

let s15 = "hello world";
let r15 = s15.startsWith("wor");
let p15 = document.getElementById("p15").innerHTML=r15;


// What is the last letter in "ChatGPT"?

let s16 = "ChatGPT";
let r16 = s16.charAt(6);
let p16 = document.getElementById("p16").innerHTML=r16;


// Replace "World" with "JavaScript" in "Hello World". What does the sentence become?

let s17 = "Hello World";
let r17 = s17.replace("World", "JavaScript");
let p17 = document.getElementById("p17").innerHTML=r17;


// Add zeroes to the start of "12345" until the string is 8 characters long. What is the resultingstring?

let s188 = "0000";
let s18 = "12345";
let r18 = s18.concat(s188);
let p18 = document.getElementById("p18").innerHTML=r18;


// What is the numerical character code of the first letter in "javaScript is fun"?

let s19 = "javaScript is fun";
let r19 = s19.indexOf("javaScript");
let p19 = document.getElementById("p19").innerHTML=r19;


// Extract the letters starting from position 1 up to position 3 in "OpenAI". Which letters?

let s20 = "OpenAI";
let r20 = s20.slice(1,4);
let p20 = document.getElementById("p20").innerHTML=r20;


// Split "Sun-Mon-Tue" at the dashes, then choose the second item in the list. What is it?

let s21 = "Sun-Mon-Tue";
let r21 = s21.split("-");
let p21 = document.getElementById("p21").innerHTML=r21[1];


// Count how many words there are in "Hello from the other side" when splitting by spaces.How many?

let s22 = "Hello from the other side";
let r22 = s22.split("").length;
let p22 = document.getElementById("p22").innerHTML=r22;


// Remove spaces before and after " test string " and measure how long the result is. Whatlength?

let s23 = "test string ";
let r23 = s23.trim().length;
let p23 = document.getElementById("p23").innerHTML=r23;


// Find the last position of the letter "a" in "banana". What is it?

let s24 = "banana";
let r24 = s24.lastIndexOf("a");
let p24 = document.getElementById("p24").innerHTML=r24;


// Does "abc123" include the exact substring "ABC"? Yes or no?

let s25 = "abc123";
let r25 = s25.includes("ABC");
let p25 = document.getElementById("p25").innerHTML=r25;


// 26.
// Extract the letters between position 2 and 4 in the string "abcdef". Which letters?

let s26 = "abcdef";
let r26 = s26.substring(2,4);
let p26 = document.getElementById("p26").innerHTML=r26;


// Change all spaces in "a b c" to underscores. What does the string become?

let s27 = "a b c";
let r27 = s27.replaceAll("","_");
let p27 = document.getElementById("p27").innerHTML=r27;


// Change all letters in "Amazing!" to lowercase. What is the output?

let s28 = "Amazing";
let r28 = s28.toLowerCase();
let p28 = document.getElementById("p28").innerHTML=r28;


// Break "foo|bar|baz" apart at the vertical bars. How many parts do you get?

let s29 = "foo|bar|baz";
let r29 = s29.split("|");
let p29 = document.getElementById("p29").innerHTML=r29;


// Join "Hello", " " and "World" together into one string. What is it?

let s30 = "Hello";
let s300 = " ";
let s3000 = "World";
let r30 = s30.concat(s300+s3000);
let p30 = document.getElementById("p30").innerHTML=r30;


// Change "quick" to "slow" within the string "quick brown fox". What is the new string?

let s31 = "quick brown fox";
let r31 = s31.replace("quick", "slow");
let p31 = document.getElementById("p31").innerHTML=r31;


// Find how many times the letter "a" occurs in "abracadabra". How many times?

let s32 = "abracadabra";
let r32 = s32.split("a").length-1;
let p32 = document.getElementById("p32").innerHTML=r32;

// Add stars to "Cat" to increase its length to 5 characters total. What does it look like?

let s33 = "Cat";
let s333 = "***";
let r33 = s33.concat(s333);
let p33 = document.getElementById("p33").innerHTML=r33;


// Count the total number of letters in "supercalifragilisticexpialidocious". What number?

let s34 = "supercalifragilisticexpialidocious";
let r34 = s34.length;
let p34 = document.getElementById("p34").innerHTML=r34;


// Find the middle letter in "abcde". Which one?

let s35 = "abcde";
let r35 = Math.floor(s35.length /2);
let p35 = document.getElementById("p35").innerHTML=r35;


// Does "Mocha" end with "cha"? Answer true or false.

let s36 = "Mocha";
let r36 = s36.endsWith("cha");
let p36 = document.getElementById("p36").innerHTML=r36;


// Take the last two characters from "2021-12-31". What are these?

let s37 = "2021-12-31";
let r37 = s37.slice(-2);
let p37 = document.getElementById("p37").innerHTML=r37;


// What is the length of an empty string ""?

let s38 = "";
let r38 = s38.length;
let p38 = document.getElementById("p38").innerHTML=r38;


// Remove spaces only from the start of the string " spaced ". What remains?

let s39 = " spaced ";
let r39 = s39.trimEnd();
let p39 = document.getElementById("p39").innerHTML=r39;


// In the string "appleapple", what letter is at position 3?

let s40 = "appleapple";
let r40 = s40.charAt(3);
let p40 = document.getElementById("p40").innerHTML=r40;


// Find how many "a" characters are in "abracadabra". Number?

let s41 = "abracadabra";
let r41 = s41.split("a").length-1;
let p41 = document.getElementById("p41").innerHTML=r41;


// Convert "Lörem Ïpsum" to a form that separates letters from accents. How might it look?

let s42 = "Lörem Ïpsum";
let r42 = s42.normalize("NFD");
let p42 = document.getElementById("p42").innerHTML=r42;

// normalization method        normalization form decomposition  


// Replace number sequences in "hello123bye" with a "#". What is the result?

let s43 = "hello123bye";
let r43 = s43.replace("123", "#");
let p43 = document.getElementById("p43").innerHTML=r43;


// What is the code number for the emoji at the start of "😀face"?

let s44 = "😀face";
let r44 = s44.charCodeAt(0);
let p44 = document.getElementById("p44").innerHTML=r44;


// Simplify "one two two three three three" by removing consecutive duplicate words. Result?

// let s45 = "one two two three three three";
// let r45 = s45.split(" ");

// What is the length after trimming spaces and non-breaking spaces in " \u00A0Hi\u00A0 "?

let s46 = " \u00A0Hi\u00A0 "
let r46 = s46.trim().length;
let p46 = document.getElementById("p46").innerHTML=r46;


// Convert "Café" to English letters only by removing accents. Result?

let s47 = "Café";
let r47 = s47.normalize("NFD");
let p47 = document.getElementById("p47").innerHTML=r47;


// Replace all forms of "the" with "a" in "The cat sat on the mat". Result?

let s48 = "The cat sat on the mat";
let r48 = s48.replace(/the/ig,"a");
let p48 = document.getElementById("p48").innerHTML=r48;


// Separate "foo,bar,baz" at commas. What list results?

let s49 = "foo,bar,baz";
let r49 = s49.split(",");
cl(r49);
let p49 = document.getElementById("p49").innerHTML=r49;
  

// Take the last 3 letters of "OpenAI". What are they?


let s50 = "OpenAI";
let r50 = s50.slice(-3);
let p50 = document.getElementById("p50").innerHTML=r50;


// Reverse the parts in "a-b-c-d" separated by dashes and join them with underscores.Result?

let s51 = "a-b-c-d";
let r51 = s51.replaceAll("-","_");
let p51 = document.getElementById("p51").innerHTML=r51;



// Reverse the letters of "abba". What is the result?

let s52 = "abba";
let r52 = s52.split("").reverse().join("");
let p52 = document.getElementById("p52").innerHTML=r52;


// Remove commas from "12,345.67". What remains?

let s53 = "12,345.67";
let r53 = s53.replace("," , "");
let p53 = document.getElementById("p53").innerHTML=r53;


// Add 'x' characters to the start of " string " to reach a length of 12. What is the new string?

let s54 = "xxxx";
let s544 = " string ";
let r54 = s54.concat(s544).length;
let p54 = document.getElementById("p54").innerHTML=r54;


// How many letters are in "🚀 Rocket" including the rocket emoji?

let s55 = "🚀 Rocket";
let r55 = s55.length;
let p55 = document.getElementById("p55").innerHTML=r55;



// Repeat the word "repeat" zero times. What is the output?57.

let s56 = "repeat";
let r56 = s56.repeat(0);
let p56 = document.getElementById("p56").innerHTML=r56;


// Replace all digits in "abc123" with stars. Result?

let s57 = "abc123";
let r57 = s57.replace( "abc123","******");
let p57 = document.getElementById("p57").innerHTML=r57;


// Replace every "ba" substring in "foobarbaz" with "**". Result?

let s58 = "foobarbaz";
let r58 = s58.replace(/ba/g, "**");
let p58 = document.getElementById("p58").innerHTML=r58;


// Remove all uppercase letters from "UPPER lower". What remain?

let s59 = "UPPER lower";
let r59 = s59.toLowerCase();
let p59 = document.getElementById("p59").innerHTML=r59;


// 60.
// Extract from "wisdom" starting at letter 3 up to the second last letter. What is the result?60

let s60 = "wisdom";
let r60 = s60.slice(3);
let p60 = document.getElementById("p60").innerHTML=r60;


// Decide if a string contains emoji characters. Expected output: true or false depending oninput.

let s61 = "😀face";
let r61 = s61.includes("😀");
let p61 = document.getElementById("p61").innerHTML=r61;


// Standardize different representations of a string’s letters and accents consistently. Output:normalized string.



// Change "hello world" to capitalized words with smaller words in lowercase. Result:64.



// Explain the difference when extracting parts of a string using negative numbers and howthey are treated. Result: Negative numbers count from the end in one case but are treatedas zero in another.65.
// Remove all HTML tags like <p>, <b> from a string to keep text only. Output example: "Helloworld"66.
// How do you make special characters safe for use in searching patterns? Output: thecharacters preceded by escape marks.67.
// Find all occurrences, even when they overlap, of "aba" in "ababa". Output: ["aba", "aba"]68.
// Convert any string to an encoded form and then back to original. Output: e.g., base64encoded and decoded forms.69.
// Separate combined words in "camelCaseExample" into individual words. Output: ["camel","Case", "Example"]70.
// Find and delete invisible or zero-width characters in strings like "Hello\u200BWorld". Output:"HelloWorld"71.
// Change letters like <, >, & into corresponding safe symbols for web pages. Example output:"a < b & c > d"72.
// Count how many times each letter appears in "hello". Output: {h:1, e:1, l:2, o:1}73.
// Make a phrase like "Crème brûlée" safe for URLs by removing accents and addinghyphens. Output: "creme-brulee"74.
// Compress repeated letters "aaabb" to show letter and count like "a3b2". Output: "a3b2"75.
// Check if a sequence is properly encoded in UTF-8. Output: true or false.76.
// Mark specified words in a sentence by wrapping them with special tags. Example output:"This
// JavaScript
// code
// rocks"77.
// Change words for numbers like "two" into numeric forms "2". Output: "2"78.
// Replace all forms of "foo" ignoring case in a sentence. Output: sentence with all "foo"variations replaced.79.
// Rearrange letters randomly in "abcdef". Output example: "fbdcea"80.
// Check if the string is in one Unicode form or another (NFC vs NFD). Outputs: "NFC" or"NFD"81.
// Remove spaces around text but keep any emoji intact like " 😀 smile ". Output: "😀 smile"

let s81 = " 😀 smile ";
let r81 = s81.trim();
document.getElementById("p68").innerHTML=r81;
cl(r81);


// Delete repeated words that appear next to each other in "word word test test word".Output: "word test"
// Name: JohnAge: 3083.
// Convert a sensitive phrase like "password" into a secret hash string. Output example:hexadecimal hash.84.
// Change "knight" into a code that represents how it sounds. Output: "K530"85.


// Turn an object into a well-formatted JSON string. Output: JSON text with indentation.86.
// Change all special space characters into normal spaces in "Hello\u00A0World". Output:"Hello World"87.
// Reverse the order of words in "hello world today" but keep each word’s letters in order.Output: "today world hello"88.
// Change all commas used as thousand separators in "1,234,567" to periods. Output:"1.234.567"89.
// Find and remove repeated consecutive words in "this is is a test test". Output: "this is atest"90.
// Write multiple lines displaying a person’s name and age like:
