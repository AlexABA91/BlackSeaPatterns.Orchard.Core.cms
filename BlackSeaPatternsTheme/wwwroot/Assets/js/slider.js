document.addEventListener('DOMContentLoaded', () => {
	const SPEED_PX_PER_SECOND = 100
	const trackSelectors = ['.jury-track', '.organizers-track', '.sponsors-track']

	const initializeTrack = (track) => {
		const viewport = track.parentElement
		if (!viewport) return

		const source = document.createDocumentFragment()
		Array.from(track.childNodes).forEach(node => {
			source.appendChild(node.cloneNode(true))
		})

		if (!Array.from(source.childNodes).some(node => node.nodeType === Node.ELEMENT_NODE)) return

		let lastViewportWidth = 0
		let lastSourceWidth = 0
		let resizeFrame = 0

		const rebuild = () => {
			const viewportWidth = viewport.clientWidth
			if (viewportWidth <= 0) return

			const measurement = document.createElement('div')
			measurement.className = 'marquee-sequence'
			measurement.style.position = 'absolute'
			measurement.style.visibility = 'hidden'
			measurement.style.pointerEvents = 'none'
			measurement.appendChild(source.cloneNode(true))
			track.appendChild(measurement)

			const sourceWidth = measurement.getBoundingClientRect().width
			measurement.remove()
			if (sourceWidth <= 0) return

			if (
				Math.abs(viewportWidth - lastViewportWidth) < 1 &&
				Math.abs(sourceWidth - lastSourceWidth) < 1
			) {
				return
			}

			const animation = track.getAnimations().find(item => item.animationName === 'scroll')
			const progress = animation?.effect?.getComputedTiming().progress
			const copiesPerHalf = Math.max(1, Math.ceil(viewportWidth / sourceWidth))

			const createHalf = (isHidden) => {
				const half = document.createElement('div')
				half.className = 'marquee-half'

				if (isHidden) {
					half.setAttribute('aria-hidden', 'true')
				}

				for (let copyIndex = 0; copyIndex < copiesPerHalf; copyIndex++) {
					const sequence = document.createElement('div')
					sequence.className = 'marquee-sequence'
					sequence.appendChild(source.cloneNode(true))

					if (isHidden || copyIndex > 0) {
						sequence.setAttribute('aria-hidden', 'true')
					}

					half.appendChild(sequence)
				}

				return half
			}

			const firstHalf = createHalf(false)
			const secondHalf = createHalf(true)
			track.replaceChildren(firstHalf, secondHalf)

			const loopWidth = firstHalf.getBoundingClientRect().width
			if (loopWidth <= 0) return

			const durationSeconds = loopWidth / SPEED_PX_PER_SECOND
			track.style.setProperty('--marquee-duration', durationSeconds + 's')

			if (animation && Number.isFinite(progress)) {
				const updatedAnimation = track.getAnimations().find(item => item.animationName === 'scroll')
				if (updatedAnimation) {
					updatedAnimation.currentTime = progress * durationSeconds * 1000
				}
			}

			lastViewportWidth = viewportWidth
			lastSourceWidth = sourceWidth
		}

		const scheduleRebuild = () => {
			cancelAnimationFrame(resizeFrame)
			resizeFrame = requestAnimationFrame(rebuild)
		}

		rebuild()

		if (window.ResizeObserver) {
			const observer = new ResizeObserver(scheduleRebuild)
			observer.observe(viewport)
		} else {
			window.addEventListener('resize', scheduleRebuild, { passive: true })
		}

		if (document.fonts?.ready) {
			document.fonts.ready.then(scheduleRebuild)
		}
	}

	trackSelectors.forEach(selector => {
		document.querySelectorAll(selector).forEach(initializeTrack)
	})
})
