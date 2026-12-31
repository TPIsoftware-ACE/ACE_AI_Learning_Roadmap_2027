<script setup lang="ts">
const { restore } = useProposal()

// sessionStorage 只存在瀏覽器端，待 hydration 後再還原選課
onMounted(restore)
</script>

<template>
  <main id="top">
    <HeroSection />
    <StatsStrip />
    <IntroSection />
    <SkillMap />
    <RoleExplorer />
    <CourseCatalog />
    <ProposalBuilder />
    <ProposalPrint />
    <ServicePlans />
    <OutcomeExample />
    <TrainingResults />
    <PathBuilder />
    <ContactCta />
  </main>
</template>
