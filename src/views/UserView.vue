<template>
  <div>
    <h1>Bienvenido</h1>

    <div class="images">
      <img src="/ima.png" alt="Imagen 1" />
      <img src="/ima1.png" alt="Imagen 2" />
    </div>
  </div>
</template>

<style scoped>
h1{
    text-align: center;
    font-size: 80px;
}

.images {
  display: flex;
  gap: 20px;
}

img {
  width: 300px;
  border-radius: 8px;
}
</style>
