export const getDifficultyBadgeClass = (difficulty) => {
    // Guard clause: if difficulty is undefined or null, return the default badge
    if (!difficulty) return "badge-ghost";

    switch(difficulty.toLowerCase()){
        case "easy" :
            return "badge-success";
        case "medium" :
            return "badge-warning";
        case "hard":
            return "badge-error";
        default :
            return "badge-ghost";
    }
}