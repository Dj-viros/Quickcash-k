let user = "";
let balance = 0;

const CODE = "Qsxfyhn";

function notify(message,type){
  let box=document.getElementById("notify");

  box.innerText=message;
  box.className=type;
  box.style.display="block";

  setTimeout(()=>{
    box.style.display="none";
  },3000);
}

function signup(){

  let n=su_name.value.trim();
  let e=su_email.value.trim();
  let p=su_pass.value;
  let c=su_confirm.value;

  if(!n || !e || !p || !c){
    return notify("Fill all fields","warning");
  }

  if(!e.includes("@gmail.com")){
    return notify("Enter a valid Gmail","error");
  }

  if(!/^\d{8}$/.test(p)){
    return notify("Password must be 8 digits","warning");
  }

  if(p!==c){
    return notify("Passwords do not match","error");
  }

  localStorage.setItem("user",
    JSON.stringify({n,e,p})
  );

  notify("Account created successfully","success");

  showLogin();
}

function login(){

  let saved=JSON.parse(
    localStorage.getItem("user")
  );

  if(!saved){
    return notify("No account found","error");
  }

  let e=li_email.value.trim();
  let p=li_pass.value;

  if(e!==saved.e || p!==saved.p){
    return notify("Invalid login details","error");
  }

  user=saved.n;

  document.getElementById("user").innerText=user;

  balance=
    Number(localStorage.getItem("balance"))
    || 200000;

  update();

  auth.style.display="none";
  app.classList.remove("hidden");

  notify("Login successful","success");
}

function update(){
  balance=Number(balance);

  document.getElementById("balance").innerText=
  balance.toLocaleString();

  localStorage.setItem(
    "balance",
    balance
  );
}

let cooldown=false;
let timer;
let timeLeft=300;

function earn(){

  if(cooldown){
    return notify(
      "Please wait for timer",
      "warning"
    );
  }

  balance+=20000;
  update();

  notify(
    "₦20,000 added successfully",
    "success"
  );

  cooldown=true;

  let btn=document.getElementById("earnBtn");

  btn.disabled=true;

  timeLeft=300;

  timer=setInterval(()=>{

    let mins=Math.floor(timeLeft/60);
    let secs=timeLeft%60;

    document.getElementById("timer").innerText=
    `Next claim in ${mins}m ${secs}s`;

    timeLeft--;

    if(timeLeft<0){
      clearInterval(timer);

      cooldown=false;

      btn.disabled=false;

      document.getElementById("timer").innerText=
      "You can claim again now!";
    }

  },1000);
}

function openPlans(){
  app.classList.add("hidden");
  plans.classList.remove("hidden");
}

function back(){
  plans.classList.add("hidden");
  app.classList.remove("hidden");
}

function buy(plan){

  const message=
`Hello Sir,

I am interested in the ${plan} plan.

Please send me your acct details.`;

  const url=
`https://wa.me/2349030106848?text=${encodeURIComponent(message)}`;

  window.open(url,"_blank");
}

function withdrawMoney(){

  let acct=acctName.value.trim();
  let bank=document.getElementById("bank").value;
  let acctNum =
  document.getElementById("acctNum").value.trim();
  let amt=Number(amount.value);
  let code=document.getElementById("code").value.trim();

  if(!acct){
    return notify("Enter account name","warning");
  }

  if(!bank){
    return notify("Select a bank","warning");
  }

  if(!/^\d{10}$/.test(acctNum)){
    return notify("Account number must be 10 digits","error");
  }

  if(code!==CODE){
    return notify("Wrong QuickCash code","error");
  }

  if(amt>balance){
    return notify("Insufficient balance","error");
  }

  balance-=amt;

  update();

  notify(
    "Withdrawal successful",
    "success"
  );
}

function logout(){
  app.classList.add("hidden");
  plans.classList.add("hidden");
  auth.style.display="flex";

  showLogin();

  notify(
    "Logged out successfully",
    "success"
  );
}

function showSignup(){
  loginPage.classList.add("hidden");
  signupPage.classList.remove("hidden");
}

function showLogin(){
  signupPage.classList.add("hidden");
  loginPage.classList.remove("hidden");
}