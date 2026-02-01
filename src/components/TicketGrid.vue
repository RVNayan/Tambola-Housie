<script setup lang="ts">
import type { Ticket } from "../utils/tambola"

defineProps<{
  tickets: Ticket[]
}>()
</script>

<template>
  <div class="ticket-column">
    <div
      v-for="(ticket, t) in tickets"
      :key="t"
      class="ticket"
    >
      <div class="grid">
        <div
          v-for="(cell, i) in ticket.flat()"
          :key="i"
          class="cell"
        >
          {{ cell }}
        </div>
      </div>
    </div>
  </div>
</template>

