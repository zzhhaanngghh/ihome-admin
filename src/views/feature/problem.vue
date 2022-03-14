<template>
  <div class="list-container">
    <el-divider>故障类型维护树</el-divider>
    <map-tree
      v-if="treeData.length"
      :data.sync="treeData"
      :usual_drop="buildingDrops"
      :end_drop="houseDrops"
      :delete_node="deleteNode"
      :rename="rename"
      :add_node="addNode"
    ></map-tree>
  </div>
</template>
<script>
  import MapTree from '@/components/MapTree'
  import { getAllPart, getByParentId } from '@/api/problem'
  export default {
    name: 'Problem',
    components: { MapTree },

    data() {
      return {
        treeData: [],
        buildingDrops: [
          {
            op: 'addCheckPoint',
            value: '添加检查项',
          },
          {
            op: 'rename',
            value: '重命名',
          },
          {
            op: 'rm',
            value: '删除该节点',
          },
        ],
        houseDrops: [
          {
            op: 'rename',
            value: '重命名',
          },
          {
            op: 'rm',
            value: '删除该节点',
          },
        ],
      }
    },
    computed: {},
    created() {},
    mounted() {
      this.fetchTree()
    },
    methods: {
      async deleteNode(id) {
        let push = {}
        push.partId = id
        const { data: res } = await deleteById(push)
      },
      async rename(item) {
        const { data: res } = await updatePart(item)
      },
      async fetchTree() {
        const { data: res } = await getAllPart()
        this.treeData = res.body
      },
      async addNode(node) {
        const { data: res } = await addPart(node)
      },
    },
  }
</script>
