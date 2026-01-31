type programmingLanguage = "C++"|"JavaScript"|"Python"; // Literal types

function selectLanguage(lang:programmingLanguage){
    lang = 'C++'
}

interface lang {
    type:"c++"|"java"|"python"
}
class findLang implements lang{
    type: "c++" | "java" | "python" = 'c++'
}


// Intersection in ts

type languages = {
    lang:"c++"|"java"|"javascript";
}
type ide = {
    ideName:"vscode"|"clion"|"pycharm";
}

type environment = languages & ide;

const devEnv:environment = {
    lang:"javascript",
    ideName:"vscode"
}

console.log(devEnv);


