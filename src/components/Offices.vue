<template>
  <ul role="list" v-bind="$attrs">
    <li>
      <Office name="Copenhagen" :invert="invert">
        1 Carlsberg Gate
        <br />
        1260, København, Denmark
      </Office>
    </li>
    <li>
      <Office name="Billund" :invert="invert">
        24 Lego Allé
        <br />
        7190, Billund, Denmark
      </Office>
    </li>
  </ul>
</template>

<script setup>
defineProps({
  invert: {
    type: Boolean,
    default: false,
  },
})
</script>

<script>
export default {
  components: {
    Office: {
      template: `
        <address
          :class="[
            'text-sm not-italic',
            invert ? 'text-neutral-300' : 'text-neutral-600',
          ]"
        >
          <strong :class="invert ? 'text-white' : 'text-neutral-950'">
            {{ name }}
          </strong>
          <br />
          <slot />
        </address>
      `,
      props: {
        name: String,
        invert: Boolean,
      },
    },
  },
}
</script>
