const ProjectInfoWidget = document.getElementsByClassName("ProjectFullScreenWidget");
const ProjectDiv = document.getElementsByClassName("projectEntry");
let indexOfProjectSelected = 0;

for(let i = 0; i < ProjectDiv.length; i++) {
    ProjectDiv[i].addEventListener("click", (e) => {
        e.stopPropagation();
        e.preventDefault();
        indexOfProjectSelected = i;
        setImageScrollingVars();
        ProjectInfoWidget[ProjectDiv[i].dataset.index].style.display = "grid";
    });
}
for(let i = 0; i < ProjectInfoWidget.length; i++) {
    document.getElementById("closeProject" + i).addEventListener("click", (e) => {
        e.stopPropagation();
        e.preventDefault();
        document.getElementById("ProjectWidget".concat(parseInt(ProjectDiv[i].dataset.index).toString())).style.display = "none";
        clearPhotoArray();
    });
}



// Image Scrolling

let projectImage;
let previousImage;
let nextImage;
let index = 0;
const imagesToShow = {
    RadioStation: [
        "/Assets/Images/PortfolioWorks/CS410/RadioStation/RadioStation1.png",
        "/Assets/Images/PortfolioWorks/CS410/RadioStation/RadioStation2.png",
        "/Assets/Images/PortfolioWorks/CS410/RadioStation/RadioStation3.png",
        "/Assets/Images/PortfolioWorks/CS410/RadioStation/RadioStation4.png",
        "/Assets/Images/PortfolioWorks/CS410/RadioStation/RadioStation5.png",
        "/Assets/Images/PortfolioWorks/CS410/RadioStation/RadioStation6.png",
        "/Assets/Images/PortfolioWorks/CS410/RadioStation/RadioStation7.png",
        "/Assets/Images/PortfolioWorks/CS410/RadioStation/RadioStation8.png",
        "/Assets/Images/PortfolioWorks/CS410/RadioStation/RadioStation9.png",
        "/Assets/Images/PortfolioWorks/CS410/RadioStation/RadioStation10.png",
        "/Assets/Images/PortfolioWorks/CS410/RadioStation/RadioStation11.png"],
    Scrambl: [
        "/Assets/Images/PortfolioWorks/PersonalProjects/Scrambl/ScrapingResults.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/Scrambl/SiteUI.png"],
    Httpserver: [
        "/Assets/Images/PortfolioWorks/PersonalProjects/HTTPServer/TerminalRunning.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/HTTPServer/MainMethod.png"],
    Redesign: ["Assets/Images/PortfolioWorks/CS-257/Redesign/Sketches/Sketch1.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/Sketches/Sketch2.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/Sketches/Sketch3.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/Sketches/Sketch4.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/Sketches/Sketch5.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/Sketches/Sketch6.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/Sketches/Sketch7.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma1.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma2.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma3.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma4.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma5.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma6.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma7.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma8.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma9.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma10.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma11.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma12.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma13.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma14.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma15.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma16.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma17.png",
        "Assets/Images/PortfolioWorks/CS-257/Redesign/NewFigma/Figma18.png"],
    DesignForCollaboration: ["/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Figma1.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Figma2.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Figma3.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Figma4.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Figma5.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Figma6.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Sketch1.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Sketch2.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Sketch3.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Sketch4.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Sketch5.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Sketch6.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Sketch7.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Sketch8.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Sketch9.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Sketch10.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Sketch11.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForCollaboration/Sketch12.png"],
    DesignForUnderstanding: ["/Assets/Images/PortfolioWorks/CS-257/DesignForUnderstanding/FinalClearDesign.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForUnderstanding/FinalPersuasiveDesign.png"],
    DesignForDimensions: ["/Assets/Images/PortfolioWorks/CS-257/DesignForDimensions/FigmaDesign.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForDimensions/BlogSiteSketches/Sketch1.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForDimensions/MainPageDesignSketches/Sketch1.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForDimensions/ViewerDesignSketches/Sketch1.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignForDimensions/FigmaCloser.png"],
    DesignOnInterviews: ["/Assets/Images/PortfolioWorks/CS-257/DesignOnInterviews/Sketch1.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignOnInterviews/Sketch2.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignOnInterviews/Sketch3.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignOnInterviews/Sketch4.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignOnInterviews/Sketch5.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignOnInterviews/Sketch6.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignOnInterviews/Sketch7.png",
        "/Assets/Images/PortfolioWorks/CS-257/DesignOnInterviews/Sketch8.png",],
    TextMeApp: ["/Assets/Images/PortfolioWorks/PersonalProjects/TextMeApplication/TextMeAppIcon.png",
    "/Assets/Images/PortfolioWorks/PersonalProjects/TextMeApplication/TextMeAppLogoLarge.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/TextMeApplication/TextMeAppScreenshot1.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/TextMeApplication/TextMeAppScreenshot2.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/TextMeApplication/TextMeAppScreenshot3.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/TextMeApplication/TextMeAppScreenshot4.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/TextMeApplication/TextMeServerAppScreenshot1.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/TextMeApplication/TextMeServerAppScreenshot2.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/TextMeApplication/TextMeServerAppScreenshot3.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/TextMeApplication/TextMeServerAppScreenshot4.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/TextMeApplication/TextMeAppLogoSmall.png",],
    Blockout: ["/Assets/Images/PortfolioWorks/PersonalProjects/Blockout/Blockout1.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/Blockout/Blockout2.png"],
    RCPZ: ["/Assets/Images/PortfolioWorks/PersonalProjects/RedCell/RedCell1.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/RedCell/RedCell2.png"],
    Revolt: ["/Assets/Images/PortfolioWorks/PersonalProjects/Revolt/Revolt1.jpg",
        "/Assets/Images/PortfolioWorks/PersonalProjects/Revolt/Revolt2.jpg"],
    OPHS: ["/Assets/Images/PortfolioWorks/PersonalProjects/OPHS/OPHS1.png",
        "/Assets/Images/PortfolioWorks/PersonalProjects/OPHS/OPHS2.png"],
    ConstructHome: ["/Assets/Images/PortfolioWorks/PersonalProjects/ConstructHome/CH1.png"]
};
let selectedPhotoArray;
let isPhotoArraySelected = false;

function setImageScrollingVars() {
    projectImage = document.getElementById("projectImage" + indexOfProjectSelected);
    previousImage = document.getElementById("previousImage" + indexOfProjectSelected);
    nextImage = document.getElementById("nextImage" + indexOfProjectSelected);

    previousImage.addEventListener("click", function(e) {
        e.stopPropagation();
        e.preventDefault();
        previousPhoto();
    })

    nextImage.addEventListener("click", function(e) {
        e.stopPropagation();
        e.preventDefault();
        nextPhoto();
    })

    if (isPhotoArraySelected === false) {
        selectedPhotoArray = getCorrectPhotoArray();
        isPhotoArraySelected = true;
    }
}

function getCorrectPhotoArray() {
    if(projectImage.dataset.project === "RadioStation") {
        return imagesToShow.RadioStation;
    }
    if(projectImage.dataset.project === "Scrambl") {
        return imagesToShow.Scrambl;
    }
    if(projectImage.dataset.project === "Httpserver") {
        return imagesToShow.Httpserver;
    }
    if(projectImage.dataset.project === "DesignForCollaboration") {
        return imagesToShow.DesignForCollaboration;
    }
    if(projectImage.dataset.project === "DesignForUnderstanding") {
        return imagesToShow.DesignForUnderstanding;
    }
    if(projectImage.dataset.project === "DesignForDimensions") {
        return imagesToShow.DesignForDimensions;
    }
    if(projectImage.dataset.project === "DesignOnInterviews") {
        return imagesToShow.DesignOnInterviews;
    }
    if(projectImage.dataset.project === "TextMeApp") {
        return imagesToShow.TextMeApp;
    }
    if(projectImage.dataset.project === "Blockout") {
        return imagesToShow.Blockout;
    }
    if(projectImage.dataset.project === "RCPZ") {
        return imagesToShow.RCPZ;
    }
    if(projectImage.dataset.project === "Revolt") {
        return imagesToShow.Revolt;
    }
    if(projectImage.dataset.project === "OPHS") {
        return imagesToShow.OPHS;
    }
    if(projectImage.dataset.project === "ConstructHome") {
        return imagesToShow.ConstructHome;
    }
    if(projectImage.dataset.project === "Redesign") {
        return imagesToShow.Redesign;
    }

}

function nextPhoto() {
    if (index !== (selectedPhotoArray.length - 1) && index < selectedPhotoArray.length - 1) {
        projectImage.setAttribute("src",selectedPhotoArray[index]);
        index++;
    } else {
        projectImage.setAttribute("src", selectedPhotoArray[index]);
        index = 0;
    }
}

function previousPhoto() {
    if (index < selectedPhotoArray.length && index !== 0) {
        projectImage.setAttribute("src",selectedPhotoArray[index]);
        index--;
    } else if (index === 0) {
        projectImage.setAttribute("src", selectedPhotoArray[index]);
        index = (selectedPhotoArray.length - 1);
    }
}

function clearPhotoArray() {
    isPhotoArraySelected = false;
    index = 0;
}

