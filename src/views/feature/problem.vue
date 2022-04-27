<template>
  <div class="list-container">
    <el-divider>质量问题维护树</el-divider>
    <problem-tree
      v-if="qualityData.length"
      :data.sync="qualityData"
      :usual_drop="buildingDrops"
      :end_drop="houseDrops"
      :delete_node="deleteNode"
      :rename="rename"
      :add_node="addNode"
    ></problem-tree>
    <el-divider>安全问题维护树</el-divider>
    <problem-tree
      v-if="safeData.length"
      :data.sync="safeData"
      :usual_drop="buildingDrops"
      :end_drop="houseDrops"
      :delete_node="deleteNode"
      :root_drop="rootDrops"
      :rename="rename"
      :add_node="addNode"
    ></problem-tree>
  </div>
</template>
<script>
  import ProblemTree from './components/ProblemTree.vue'
  import { getAllPart, add, deleteById } from '@/api/problem'
  export default {
    name: 'Problem',
    components: { ProblemTree },
    data() {
      return {
        qualityData: [],
        safeData: [],
        buildingDrops: [
          {
            op: 'addCheckPoint',
            value: '添加问题项',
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
        rootDrops: [
          {
            op: 'addCheckPoint',
            value: '添加问题项',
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
        push.faultId = id
        const { data: res } = await deleteById(push)
      },
      async rename(item) {
        const { data: res } = await updatePart(item)
      },
      async fetchTree() {
        const { data: res } = await getAllPart()
        let list = _.cloneDeep(res.body)
        this.qualityData = list.filter((l) => l.faultType == 1)
        let root1 = {
          parentId: 'root',
          faultName: '问题列表',
          faultLevel: 0,
          sort: 1,
          faultId: '-1',
          faultType: 1,
        }
        this.qualityData.push(root1)
        this.safeData = list.filter((l) => l.faultType == 2)
        let root2 = {
          parentId: 'root',
          faultName: '问题列表',
          faultLevel: 0,
          sort: 1,
          faultId: '-1',
          faultType: 2,
        }
        this.safeData.push(root2)
      },
      async addNode(node) {
        const { data: res } = await add(node)
      },
    },
  }
</script>
