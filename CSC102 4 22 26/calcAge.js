function calcAge()
{
    var dobInput = document.getElementById("dob").value;

    if (!dobInput)
    {
        document.getElementById("result").innerHTML = "Please select a date";
    }

    var today = new Date();
    var dob = new Date(dobInput);
    alert(dob);
    var age  = today.getFullYear() - dob.getFullYear();
    var bdMon;
    
    if (today.getMonth() < dob.getMonth())
     { age--;

     }
    else if ((today.getMonth() == dob.getMonth())  && (today.getDay() > dob.getDay()))
      {age--;}
    

    document.getElementById("result").innerHTML = " Your age is " + age;

}    
