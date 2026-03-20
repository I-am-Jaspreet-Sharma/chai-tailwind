const styles = {
    "chai-bg-gray-900": `background-color: rgb(15, 23, 43);`,
    "chai-bg-slate-900": `background-color: rgb(15, 23, 43);`,
    "chai-bg-green-500": `background-color: rgb(0, 201, 81);`,
    "chai-bg-black": `background-color: rgb(0, 0, 0);`,
    "chai-text-blue-400": `color: rgb(81, 162, 255);`,
    "chai-text-cyan-400": `color: rgb(0, 211, 242);`,
    "chai-text-green-400": `color: rgb(5, 223, 114);`,
    "chai-text-white": `color: rgb(255,255,255);`,
    "chai-text-orange-400": `color: rgb(255, 137, 4);`,
    "chai-m-6": `margin: 24px;`,
    "chai-px-6": `padding-left: 24px; padding-right: 24px;`,
    "chai-py-3 ": `padding-top: 12px; padding-bottom: 12px;`,
    "chai-rounded-xl ": `border-radius: 12px;`,
};
for(const style in styles){
    const elements = document.querySelectorAll(`.${style}`)
    elements.forEach(element => {
        if(!element.hasAttribute("style")){
            element.setAttribute("style", styles[style]);
        }
            else{
                let styleValue = element.getAttribute("style");
                styleValue += styles[style];
                element.setAttribute("style", styleValue);
            }
    });
}