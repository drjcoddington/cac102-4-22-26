var dark = false;
function toggleDark()
{
    if (dark)
    {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        dark = false;
    }
    else
    {
         document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        dark = true;
    }
    }