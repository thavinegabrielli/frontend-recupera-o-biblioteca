document.getElementById("Virtuário").style.fontSize = "30px";

function cute() {
    document.getElementById("Virtuário").textContent = "Virtuário";
}

function achou() {
    document.getElementById("Virtuário").textContent = "Bem-vindo(a) a biblioteca Virtuario!";
}

document.getElementById("Virtuário").addEventListener("mouseout", cute);
document.getElementById("Virtuário").addEventListener("mouseover", achou);