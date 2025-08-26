<template>
  <main>
    <header class="pa6">
      <w-list
        selection-color="transparent"
        gap="3"
        class="w-flex row justify-center align-center gap3"
        nav
        :items="[
          { label: 'Home', route: '/' },
        ]"
      >
      </w-list>
    </header>
    <nuxt-page />
    <footer>Footer</footer>
  </main>
</template>

<script>
import 'boxicons/css/boxicons.css'
</script>
