<template>
  <div class="list-container">
    <el-divider>映射树</el-divider>
    <map-tree
      v-if="treeData.length"
      :data="treeData"
      :building_drop="buildingDrops"
      :house_drop="houseDrops"
    ></map-tree>
  </div>
</template>
<script>
  import MapTree from '@/components/MapTree'
  export default {
    name: 'BuildingList',
    components: { MapTree },

    data() {
      return {
        treeData: [],
        buildingDrops: [
          {
            op: 'add',
            value: '添加房源',
          },
        ],
        houseDrops: [
          {
            op: 'rm',
            value: '删除房源',
          },
        ],
      }
    },
    computed: {},
    created() {},
    mounted() {
      // getTreeList()
      // 扁平数据 变成 多层数据 递归数据
      const data = {}
      // this.treeData = [...data.parent, ...data.child]
      this.treeData = [
        {
          isLeaf: false,
          parentId: '0',
          partId: '55',
          partLevel: 0,
          partName: '公建芯造',
          sort: 0,
        },
        {
          isLeaf: true,
          parentId: '0',
          partId: '123',
          partLevel: 0,
          partName: '房屋芯造',
          sort: 0,
        },
        {
          isLeaf: true,
          parentId: '123',
          partId: '321',
          partLevel: 1,
          partName: 'leaf 2 1',
          sort: 0,
        },

        {
          isLeaf: true,
          parentId: '55',
          partId: '1',
          partLevel: 1,
          partName: '九栋',
          sort: 0,
        },
        {
          isLeaf: false,
          parentId: '1',
          partId: '2',
          partLevel: 3,
          partName: '1208室',
          sort: 0,
        },
      ]
    },
    methods: {},
  }
</script>
