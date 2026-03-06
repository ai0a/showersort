document.querySelector("#random").addEventListener('click', () => {
	const count = parseInt(document.querySelector("random-count")?.value) || 100
	const result = []
	for (let i = 0; i < count; i++) {
		result.push(Math.trunc(Math.random() * 100))
	}
	document.querySelector("#list").value = JSON.stringify(result)
})

let animationFrameHandle;

document.querySelector("#sort-button").addEventListener("click", () => {
	if (animationFrameHandle !== undefined) {
		window.cancelAnimationFrame(animationFrameHandle)
	}
	initializeShowersort(JSON.parse(document.querySelector("#list").value))
	document.querySelector("#visualization").height = -showersortFloorHeight + 100
	const context = document.querySelector("#visualization").getContext("2d")
	context.fillStyle = "grey"
	context.fillRect(0, context.canvas.height-5, context.canvas.width, 5)

	context.fillRect(context.canvas.width * 0.3, 0, context.canvas.width * 0.3, 80)
	context.fillRect(context.canvas.width * 0.2, 80, context.canvas.width * 0.6, 15)
	const animationFrameHandler = () => {
		showersortPhysicsTick()
		if (showersortDroplets.length <= 0) {
			document.querySelector("#sorted").value = JSON.stringify(showersortSortedList)
			alert("All done!")
			return
		}
		context.clearRect(0, 95, context.canvas.width, context.canvas.height - 100)
		for (const droplet of showersortDroplets) {
			context.fillStyle = "aqua"
			context.fillRect(context.canvas.width / 2, 95 - droplet.y, 5, 7);
		}
		animationFrameHandle = window.requestAnimationFrame(animationFrameHandler)
	}
	animationFrameHandle = window.requestAnimationFrame(animationFrameHandler)
})

let showersortSortedList;
let showersortDroplets;
let showersortFloorHeight;

function initializeShowersort(unsortedList) {
	showersortSortedList = []
	showersortDroplets = []
	let maxValue = 0
	for (const element of unsortedList) {
		if (element > maxValue) {
			maxValue = element
		}
		showersortDroplets.push({y: 0, velocity: -element, value: element})
	}
	showersortFloorHeight = -maxValue * maxValue
}

function showersortPhysicsTick() {
	const GRAVITY_STRENGTH = 0.1
	showersortDroplets = showersortDroplets
		.map(droplet => {
			droplet.y += droplet.velocity
			droplet.velocity -= GRAVITY_STRENGTH
			return droplet
		})
		.filter(droplet => {
			if (droplet.y < showersortFloorHeight) {
				showersortSortedList.push(droplet.value)
				return false
			}
			return true
		})
}