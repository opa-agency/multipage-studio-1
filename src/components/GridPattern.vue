<template>
  <svg ref="svgRef" aria-hidden="true" v-bind="$attrs">
    <rect width="100%" height="100%" :fill="`url(#${id})`" stroke-width="0" />
    <svg x="50%" :y="yOffset" stroke-width="1" class="overflow-visible">
      <path
        v-for="(block, index) in staticBlocks"
        :key="`static-${block}`"
        class="grid-block"
        stroke-linejoin="round"
        :transform="`translate(${-32 * block[1] + 96 * block[0]} ${160 * block[1]})`"
        d="M45.119 4.5a11.5 11.5 0 0 0-11.277 9.245l-25.6 128C6.82 148.861 12.262 155.5 19.52 155.5h63.366a11.5 11.5 0 0 0 11.277-9.245l25.6-128c1.423-7.116-4.02-13.755-11.277-13.755H45.119Z"
      />
      <path
        v-for="block in hoveredBlocks"
        :key="`hover-${block[2]}`"
        class="grid-block grid-block--hover"
        stroke-linejoin="round"
        :transform="`translate(${-32 * block[1] + 96 * block[0]} ${160 * block[1]})`"
        d="M45.119 4.5a11.5 11.5 0 0 0-11.277 9.245l-25.6 128C6.82 148.861 12.262 155.5 19.52 155.5h63.366a11.5 11.5 0 0 0 11.277-9.245l25.6-128c1.423-7.116-4.02-13.755-11.277-13.755H45.119Z"
      />
    </svg>
    <defs>
      <pattern
        :id="id"
        width="96"
        height="480"
        x="50%"
        pattern-units="userSpaceOnUse"
        :pattern-transform="`translate(0 ${yOffset})`"
        fill="none"
      >
        <path d="M128 0 98.572 147.138A16 16 0 0 1 82.883 160H13.117a16 16 0 0 0-15.69 12.862l-26.855 134.276A16 16 0 0 1-45.117 320H-116M64-160 34.572-12.862A16 16 0 0 1 18.883 0h-69.766a16 16 0 0 0-15.69 12.862l-26.855 134.276A16 16 0 0 1-109.117 160H-180M192 160l-29.428 147.138A15.999 15.999 0 0 1 146.883 320H77.117a16 16 0 0 0-15.69 12.862L34.573 467.138A16 16 0 0 1 18.883 480H-52M-136 480h58.883a16 16 0 0 0 15.69-12.862l26.855-134.276A16 16 0 0 1-18.883 320h69.766a16 16 0 0 0 15.69-12.862l26.855-134.276A16 16 0 0 1 109.117 160H192M-72 640h58.883a16 16 0 0 0 15.69-12.862l26.855-134.276A16 16 0 0 1 45.117 480h69.766a15.999 15.999 0 0 0 15.689-12.862l26.856-134.276A15.999 15.999 0 0 1 173.117 320H256M-200 320h58.883a15.999 15.999 0 0 0 15.689-12.862l26.856-134.276A16 16 0 0 1-82.883 160h69.766a16 16 0 0 0 15.69-12.862L29.427 12.862A16 16 0 0 1 45.117 0H128" />
      </pattern>
    </defs>
  </svg>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  yOffset: {
    type: Number,
    default: 0,
  },
  interactive: {
    type: Boolean,
    default: false,
  },
})

const svgRef = ref(null)
const id = ref(`grid-${Math.random().toString(36).slice(2, 9)}`)
const hoveredBlocks = ref([])
const currentBlock = ref(null)
let counter = 0

const staticBlocks = [
  [1, 1],
  [2, 2],
  [4, 3],
  [6, 2],
  [7, 4],
  [5, 5],
]

const addHoveredBlock = (x, y) => {
  const key = counter++
  hoveredBlocks.value = [...hoveredBlocks.value, [x, y, key]]
  window.setTimeout(() => {
    hoveredBlocks.value = hoveredBlocks.value.filter((block) => block[2] !== key)
  }, 1000)
}

const handleMouseMove = (event) => {
  if (!props.interactive || !svgRef.value) {
    return
  }

  const rect = svgRef.value.getBoundingClientRect()
  let x = event.clientX - rect.left
  let y = event.clientY - rect.top

  if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
    return
  }

  x = x - rect.width / 2 - 32
  y = y - props.yOffset
  x += Math.tan(32 / 160) * y
  x = Math.floor(x / 96)
  y = Math.floor(y / 160)

  if (currentBlock.value?.[0] === x && currentBlock.value?.[1] === y) {
    return
  }

  currentBlock.value = [x, y]
  addHoveredBlock(x, y)
}

onMounted(() => {
  if (!props.interactive) {
    return
  }
  window.addEventListener('mousemove', handleMouseMove)
})

onBeforeUnmount(() => {
  if (!props.interactive) {
    return
  }
  window.removeEventListener('mousemove', handleMouseMove)
})
</script>

<style scoped>
.grid-block--hover {
  opacity: 0;
  animation: gridFade 1s ease-out forwards;
}

@keyframes gridFade {
  0% {
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}
</style>


