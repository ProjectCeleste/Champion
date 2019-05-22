<template>
  <div class="hello">
    <h1>{{ msg }}</h1>
    <tooltip title="Bowman"
             icon="Units/BBowman64_ua.png"
             description="Able to absorb things and efficient against Infantry."
             type="Infantry"
             :cost="{food: 100, wood: 20, gold: 20, stone: 5, pop: 2}"
             :upgrades="[
                {text: '+x% Upgrade', positive: true},
                {text: '-x% Downgrade', positive: false},
                {text: 'Can Be Toggled On/Off', positive: null},
              ]"
              :stats="{
                MaxHitpoints: 150,
                Damage: 10.5,
                ArmorInfantry: 0.57,
                TrainTime: '12s',
              }"/>
  </div>
</template>

<script>
  export default {
    name: 'HelloWorld',
    props: {
      msg: String
    }
  }
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped lang="scss">

</style>
