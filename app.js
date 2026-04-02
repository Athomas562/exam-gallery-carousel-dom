const pictures = [
	{
		artist: "Steve Green'hitch",
		date: "October 26 2016",
		title: "Mountain Lake",
		img: "assets/forest.jpg",
	},
	{
		artist: "John Rocks",
		date: "November 02 2026",
		title: "Pacfic Ocean",
		img: "assets/ocean.jpg",
	},
	{
		artist: "Suzy Fallia",
		date: "April 01 1999",
		title: "Oregon Falls",
		img: "assets/waterfall.jpg",
	},
	{
		artist: "Elisabeth Hickio",
		date: "March 12 2012",
		title: "Down The Road",
		img: "assets/hiking.jpg",
	},
	{
		artist: "Miranda Brand",
		date: "June 06 2018",
		title: "Mediteranean Sea",
		img: "assets/sea.jpg",
	},
];

const $btns = document.querySelectorAll(".carousel-btn");
const $h2 = document.createElement("h2");

function CreateDiv(i) {
	const $div = document.createElement("div");
	const $h3 = document.createElement("h3");
	const $p = document.createElement("p");

	$div.classList.add("carousel-btn-description");
	$div.appendChild($h3);
	$div.appendChild($p);

	$h3.textContent = pictures[i].artist;
	$p.textContent = pictures[i].date;

	return $div;
}
for (let i = 0; i < $btns.length; i++) {
	$btns[i].addEventListener("click", () => {
		for (let i = 0; i < $btns.length; i++) {
			$btns[i].classList.remove("carousel-btn-active");
			const $remove = $btns[i].querySelector(".carousel-btn-description");
			if ($remove) {
				$remove.remove();
			}
		}
		$btns[i].classList.add("carousel-btn-active");
		$btns[i].appendChild(CreateDiv(i));
		$btns[i].appendChild($h2);
		$h2.textContent = pictures[i].title;
	});
}
