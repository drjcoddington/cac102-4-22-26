var dark = false;
function toggleDark()
{
    if (dark)
    {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        dark = false;
        document.getElementById("darkBTN").style.backgroundColor = "black";
        document.getElementById("darkBTN").style.color = "white";
    }
    else
    {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        dark = true;
        document.getElementById("darkBTN").style.backgroundColor = "white";
        document.getElementById("darkBTN").style.color = "black";


    }
}