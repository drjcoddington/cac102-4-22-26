/*function timer()
{
    var count = 10;
    var i;

    for (i = count; i >= 0;i--)      
    {
    timerID = setTimeout(function()
         {
            document.getElementById("result").innerHTML = i;
        }, (10-i) * 1000);      
    }
}
    
  */
      function timer()
      {

        for (let i = 10;i >=0; i--)
        {
            timerID = setTimeout(function ()
            {
                    document.getElementById("result").innerHTML =  i;
             
            }, (10-i) * 1000);
            //*1000 time set in milliseconds, 1000 equals 1 second
        }
    }
        