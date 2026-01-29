<script setup lang="ts">
const { data: sejours, pending, error } = await useFetch('/api/sejours')
</script>