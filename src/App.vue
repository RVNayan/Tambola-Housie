<script setup lang="ts">
import { ref } from "vue"
import jsPDF from "jspdf"
import html2canvas from "html2canvas"
import TicketGrid from "./components/TicketGrid.vue"
import { generatePage, type Ticket } from "./utils/tambola"

const pages = ref(2)
const ticketsPerSide = ref(8)

const documentPages = ref<
  { left: Ticket[]; right: Ticket[] }[]
>([])

function generate() {
  documentPages.value = []
  for (let i = 0; i < pages.value; i++) {
    documentPages.value.push(
      generatePage(ticketsPerSide.value)
    )
  }
}

async function downloadPDF() {
  const pdf = new jsPDF("p", "mm", "a4")

  for (let i = 0; i < documentPages.value.length; i++) {
    const el = document.getElementById(`page-${i}`)
    if (!el) continue

    const canvas = await html2canvas(el, { scale: 2 })
    const img = canvas.toDataURL("image/png")

    const w = pdf.internal.pageSize.getWidth()
    const h = (canvas.height * w) / canvas.width

    if (i > 0) pdf.addPage()
    pdf.addImage(img, "PNG", 0, 0, w, h)
  }

  pdf.save("tambola.pdf")
}
</script>

<template>
  <div class="controls">
    <label>
      Pages:
      <input type="number" v-model="pages" min="1" />
    </label>

    <label>
      Tickets per side:
      <input type="number" v-model="ticketsPerSide" min="1" />
    </label>

    <button @click="generate">Generate</button>
    <button
      @click="downloadPDF"
      :disabled="!documentPages.length"
    >
      Download PDF
    </button>
  </div>

  <div
    v-for="(page, i) in documentPages"
    :key="i"
    :id="`page-${i}`"
    class="page"
  >
    <div class="side">
      <TicketGrid :tickets="page.left" />
    </div>
    <div class="side">
      <TicketGrid :tickets="page.right" />
    </div>
  </div>
</template>
