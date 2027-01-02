<!-- PHONES HELD SIDEWAYS: little height, so everything gets its own small size and place. tablets and upright phones are not touched -->
<style>
@media (orientation:landscape) and (max-height:440px){
 :root{--n:clamp(36px,13.2vh,50px);--hhToastTop:clamp(58px,24vh,104px)}
 html body #hhToast{padding:6px 13px!important;font-size:calc(15px*var(--z,1))!important}
 /* home */
 #hmTop{top:max(6px,env(safe-area-inset-top))}#hmTop .hmPill{height:var(--n)}#hmBadge{width:calc(var(--n) - 9px);height:calc(var(--n) - 9px);font-size:18px}#hmWho{font-size:15px}#hmWho small{display:none}#hmXp{width:92px;height:5px}#hmCoins{font-size:20px;padding:0 13px 0 8px;gap:7px}#hmCoins svg{width:24px;height:24px}#hmSound{width:var(--n)}#hmSound svg{width:21px;height:21px}
 #hmMain{top:calc(var(--n) + 10px);bottom:calc(var(--n) + 16px);transform:none;width:auto;max-width:56vw;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
 #hhLogo{width:auto;height:clamp(80px,33vh,150px);max-height:none;flex:0 1 auto;min-height:0}
 #hmPlayRow{margin-top:clamp(5px,2.6vh,14px);gap:16px;flex:none}
 #startBtn{height:clamp(44px,17vh,70px);padding:0 34px 0 25px!important;gap:11px;border-radius:15px;font-size:clamp(27px,10.2vh,42px)!important;box-shadow:0 5px 0 #98200a,0 10px 22px rgba(255,90,20,.36),inset 0 2px 0 rgba(255,255,255,.55)!important}
 #startHighScore{white-space:nowrap;font-size:17px!important}#startHighScore small{font-size:12px}#startHighScore b{font-size:24px}
 #hmCar{bottom:calc(var(--n) + 20px)}#hmCar b{font-size:clamp(19px,3vw,28px)}#hmCar span{font-size:14px}
 #secondaryMenu{bottom:max(7px,env(safe-area-inset-bottom))!important}
 #startscreen .secondaryMenuBtn{flex-direction:row!important;height:var(--n);gap:7px;padding:0 4px;border-radius:12px;border-bottom-width:3px;font-size:clamp(12.500px,2.02vw,20px);white-space:nowrap}#startscreen .secondaryMenuBtn svg{width:calc(var(--n)*.54);height:calc(var(--n)*.54)}
 #dailyBtn.ready::after{width:20px;height:20px;top:-7px;right:-3px;font-size:14px;line-height:20px;box-shadow:0 0 0 2px #fff,0 3px 7px rgba(0,0,0,.4)}
 /* garage */
 #gxTop{top:max(6px,env(safe-area-inset-top));left:12px;right:12px;gap:7px}#gxTop>*{height:var(--n)}#gxBack{font-size:18px!important;padding:0 13px 0 6px!important;gap:4px;border-radius:12px}#gxBack svg{width:22px;height:22px}
 #gxLv{font-size:15px!important;padding:0 11px 0 5px!important;gap:8px}#gxLv i{width:calc(var(--n) - 9px);height:calc(var(--n) - 9px);font-size:17px;border-radius:9px}#gxLv small{display:none}#gxLv .gxXp{width:84px;height:5px}#gxLv .gxXp i{border-radius:5px!important}
 #gxCoins{font-size:19px;padding:0 13px 0 8px;gap:7px}#gxCoins svg{width:23px;height:23px}
 #gxStats{left:12px;top:calc(var(--n) + 13px);width:clamp(150px,22vw,205px);padding:7px 11px 9px}#gxStats h3{font-size:18px}#gxStats p{font-size:12.500px;margin:0}.gxS{margin-top:3px;font-size:12.500px}.gxS u{height:4px;margin-top:2px}
 #gxPick{left:auto;right:12px;bottom:calc(var(--n) + 19px);gap:7px}.gxArr,#gxPick .gxGo{height:clamp(40px,14.500vh,50px)}.gxArr{width:clamp(40px,14.500vh,50px);border-radius:12px!important}.gxArr svg{width:24px;height:24px}#gxPick .gxGo{min-width:clamp(120px,19vw,180px);padding:0 12px!important;font-size:19px!important;border-radius:12px}
 #gxNav{left:10px;right:10px;bottom:max(7px,env(safe-area-inset-bottom));gap:6px}#gxNav button{height:var(--n);gap:5px;padding:0 3px;border-radius:12px;border-bottom-width:3px;font-size:clamp(12.500px,1.95vw,19px)!important;white-space:nowrap}#gxNav svg{width:calc(var(--n)*.5);height:calc(var(--n)*.5)}
 #gx.open #gxLv{display:none}#gx.open #gxCoins{margin-left:0}
 #gxWin{top:6px;right:10px;bottom:calc(var(--n) + 16px);width:min(440px,52vw);border-radius:15px}#gxWin header{height:36px;font-size:20px;padding:0 4px 0 13px}#gxX{width:34px;height:34px}#gxX svg{width:18px;height:18px}
 #gxBody{padding:8px}#gxFoot{padding:6px 10px 10px;gap:10px}#gxFoot div{font-size:17px;line-height:1.05}#gxFoot small,.gxC small{font-size:12px;line-height:1.2;margin-top:2px}#gxFoot small{display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}#gxFoot .gxGo{height:36px;min-width:118px;padding:0 13px!important;font-size:17px!important;border-radius:11px}
 .gxGrid{grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:7px}.gxCard{padding:3px 3px 6px!important;border-radius:11px;font-size:14px!important}.gxCard em{font-size:12.500px;margin-top:1px}.gxPaint{height:40px;margin:1px 1px 5px;border-radius:8px}
 .gxNow{margin-top:2px;font-size:12.500px}.gxNote{font-size:12.500px;margin:0 2px 7px}.gxC{padding:7px 9px;gap:9px;margin-bottom:6px;border-radius:11px;font-size:16px}.gxC>svg{width:34px;height:34px;padding:6px;border-radius:9px}.gxB{height:36px;min-width:70px;font-size:16px!important}.gxBig{width:54px;height:54px;font-size:29px;border-radius:15px;margin:0 auto 6px}.gxMid{font-size:17px}
 /* driving: more road, but every button is still big enough for a thumb */
 #hhHud{--b:clamp(47px,16.500vh,64px)!important;--g:7px!important;--mb:max(9px,env(safe-area-inset-bottom))!important}
 #hhHud #hhSteerControls .hhSteerArrow{width:calc(var(--b)*1.3)!important;height:calc(var(--b)*1.14)!important}
 #hhRight{grid-template-columns:var(--b) calc(var(--b)*1.18);grid-template-rows:calc(var(--b)*.82) calc(var(--b)*.76) var(--b)!important}#hhHud button,#hhHud .hhSteerArrow{border-radius:15px!important;border-bottom-width:3px!important}
 #hhHud #hhGas,#hhHud #hhBrake,#hhHud #hhHorn{font-size:calc(var(--b)*.24*var(--z,1))!important}#hhHud #hhNos{font-size:calc(var(--b)*.31*var(--z,1))!important}#hhHud #hhHand{font-size:calc(var(--b)*.215*var(--z,1))!important}
 #hhDialBox{right:calc(max(clamp(10px,2.4vmin,20px),env(safe-area-inset-right)) + var(--b)*2.18 + var(--g)*2.2);width:calc(var(--b)*1.5);height:calc(var(--b)*1.5)}#hhHud.inside #hhDialBox{display:none}
 #hhMe,#hhBar{top:max(6px,env(safe-area-inset-top));gap:6px}.hhTile{height:var(--n)}#hhHud #hhBar button{width:var(--n)!important;height:var(--n)!important;border-radius:12px!important}#hhHud #hhBar button svg{width:20px!important;height:20px!important}
 #hhLv{padding:0 5px}#hhLv i,#hhLv span{display:none}#hhLv b{width:calc(var(--n) - 10px);height:calc(var(--n) - 10px);font-size:calc(17px*var(--z,1))}#hhCash{padding:0 11px 0 7px;gap:6px;font-size:calc(18px*var(--z,1))}#hhCash svg{width:22px;height:22px}
 #hhScore{top:max(4px,env(safe-area-inset-top));width:clamp(130px,20vw,190px)}#hhScore small{font-size:calc(11px*var(--z,1))}#hhScore b{font-size:calc(clamp(28px,10.500vh,40px)*var(--z,1))}#hhBst{height:18px;margin-top:2px}#hhBst span{font-size:calc(12px*var(--z,1))}
 #hhChips{top:calc(var(--n) + 13px)}#hhChips span{height:24px;padding:0 9px;font-size:calc(13px*var(--z,1))}
}
@media (orientation:landscape) and (max-height:335px){ /* map screen: no long text, so the price button fits */
 #mpBox header{padding:3px 12px}#mpList{padding:7px 9px}.mpC{flex-basis:clamp(150px,23.5vw,190px)}.mpT{padding-top:5px}.mpT b{font-size:18px}.mpT span{display:none}.mpC>button{height:32px;margin:4px 9px 9px;font-size:15px;border-radius:10px}.mpB{font-size:12.500px;padding:3px 7px;right:5px;top:5px}#mpBox footer{padding:0 12px 9px}#mpGo{height:40px}
}
</style>
