/* =================================
   OPEN INVITATION
================================= */

function openInvitation() {

    document
        .getElementById("invitation")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =================================
   COUNTDOWN
   16 AUGUST 2026
================================= */

const eventDate =
    new Date("August 16, 2026 00:00:00").getTime();


function updateCountdown() {

    const now =
        new Date().getTime();


    const distance =
        eventDate - now;


    if (distance <= 0) {

        document.getElementById("days").textContent = "00";

        document.getElementById("hours").textContent = "00";

        document.getElementById("minutes").textContent = "00";

        document.getElementById("seconds").textContent = "00";

        return;

    }


    const days =
        Math.floor(
            distance /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (distance %
                (1000 * 60 * 60 * 24))
            /
            (1000 * 60 * 60)
        );


    const minutes =
        Math.floor(
            (distance %
                (1000 * 60 * 60))
            /
            (1000 * 60)
        );


    const seconds =
        Math.floor(
            (distance %
                (1000 * 60))
            /
            1000
        );


    document.getElementById("days").textContent =
        String(days).padStart(2, "0");


    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");


    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");


    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}


updateCountdown();


setInterval(
    updateCountdown,
    1000
);


/* =================================
   BOY / GIRL VOTING
================================= */

let boyVotes = 0;

let girlVotes = 0;


function voteBoy() {

    boyVotes++;


    document.getElementById("boyVotes")
        .textContent =
        boyVotes +
        (boyVotes === 1
            ? " vote"
            : " votes");


    document.getElementById("voteMessage")
        .textContent =
        "💙 You voted Team Boy!";

}


function voteGirl() {

    girlVotes++;


    document.getElementById("girlVotes")
        .textContent =
        girlVotes +
        (girlVotes === 1
            ? " vote"
            : " votes");


    document.getElementById("voteMessage")
        .textContent =
        "💗 You voted Team Girl!";

}