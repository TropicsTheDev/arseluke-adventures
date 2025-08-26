<template>
  <main>
    <!-- Hero Section -->
    <section class="hero pa12 text-center">
      <div class="mb9">
        <h1 class="headline text-bold mb4">⚔️ Arseluke Adventures 🗡️</h1>
        <p class="title2 mb6">
          A brand new original anime world — follow along as it comes to life!
        </p>
        <w-button bg-color="primary" round xl> Learn More </w-button>
      </div>
      <w-image src="silver-blades.jpg" max-width="66%"></w-image>
    </section>

    <!-- Blurb Section -->
    <section class="blurb pa12 text-center">
      <w-grid>
        <h2 class="title2 text-bold mb4">About the Project</h2>
        <p>
          Born from the shared adventures of our Dungeons & Dragons campaign,
          <strong>Arseluke Adventures</strong> is a growing universe where dice
          rolls transform into legends. Right now, we're in the early stages of
          bringing our world to life—crafting lore on World Anvil, sharing
          character stories on Instagram, and building a community of fellow
          tabletop dreamers. While animation is our ultimate goal, every great
          saga starts with solid foundations. Follow along as we develop our art
          style, refine our storytelling, and lay the groundwork for the
          animated series to come. The quest has just begun!
        </p>
      </w-grid>
    </section>

    <w-divider class="mx12" />

    <!-- Quick Links -->
    <section class="links pa12 text-center">
      <w-grid>
        <h2 class="title2 text-bold mb6">Explore the Lore</h2>
        <div class="mxa">
          <w-flex class="w-flex gap12">
            <a
              v-for="(link, i) in worldAnvilLinks"
              :href="link.url"
              target="_blank"
              class="white xs4"
            >
              <w-card
                class="text-left"
                :title="link.label"
                title-class="grey-dark5--bg"
              >
                <p>
                  {{ link.text }}
                </p>
                <w-icon class="mr1" xl color="primary"> bx bx-right-arrow-alt </w-icon>
              </w-card>
            </a>
          </w-flex>
        </div>
      </w-grid>
    </section>

    <!-- Signup Form -->
    <section class="signup pa12 text-center">
      <h2 class="text-2xl text-bold mb6">Sign Up for Updates</h2>
      <w-form
        @submit.prevent="handleSignup"
        class="w-flex column gap6 mxa"
        style="max-width: 25%"
      >
        <w-input
          v-model="email"
          type="email"
          label="Email"
          label-position="inside"
          required
        />
        <w-button bg-color="primary" round lg type="submit">
          Subscribe
        </w-button>
      </w-form>
    </section>
  </main>
</template>

<script setup>
const $waveui = inject("$waveui");
const email = ref("");
const worldAnvilLinks = ref([
  {
    label: "World Overview",
    url: "https://www.worldanvil.com/w/arseluke-adventures-tropicsthequester",
    text: "Dive into the complete compendium of our Arseluke—its history, factions, and sprawling landscapes. Explore maps, timelines, and deep lore on World Anvil.",
  },
  {
    label: "Characters",
    url: "https://www.worldanvil.com/your-world/characters",
    text: "Explore detailed profiles of heroes, villains, and NPCs from the world of Arseluke. Learn about their backstories, abilities, and motivations.",
  },
  {
    label: "Lore",
    url: "https://www.worldanvil.com/your-world/lore",
    text: "Dive into the rich history, geography, and cultures of our campaign setting. Discover ancient empires, magical artifacts, and political factions.",
  },
]);

function handleSignup() {
  if (!email.value) return;
  // Replace with your API or mailing list integration
  console.log("Email submitted:", email.value);
  $waveui.notify("Thanks for signing up!", "success");
  email.value = "";
}
</script>
