var toggle = false;
var colorNum = 1;

function toggleFunc()
{
    
    if (toggle)
    {
        document.getElementById("toggleBTN").style.backgroundColor = "#ff0000";
        toggle = false;
    }
    else
    {
        document.getElementById("toggleBTN").style.backgroundColor = "#0000ff";
        toggle = true;

    }
}
function cycle()
{
  if (colorNum == 1)
  {
    document.getElementById("cycleBTN").style.backgroundColor = "#ffff00";
    colorNum ++;   //colorNum = colorNum + 1
  }
  else if (colorNum == 2)
  
  {
    document.getElementById("cycleBTN").style.backgroundColor =" #00ffff";
    colorNum++;
  }
  else if (colorNum ==3 )
  {
     document.getElementById("cycleBTN").style.backgroundColor =" #3aed73";
    colorNum++;
  }
  else if (colorNum == 4)
  {
    document.getElementById("cycleBTN").style.backgroundColor =" #f138d6";
    colorNum = 1;
  }

  

}