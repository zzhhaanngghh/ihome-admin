<template>
  <div>
    <el-card>
      <div class="ly-tree-container">
        <el-tree
          :data="allData"
          :props="defaultProps"
          default-expand-all
          :expand-on-click-node="false"
          :render-content="render"
        ></el-tree>
      </div>
    </el-card>
  </div>
</template>

<script>
  import _ from 'lodash'
  export default {
    name: 'MapTree',
    props: {
      data: { type: Array, default: () => [] },
      building_drop: { type: Array },
      house_drop: { type: Array },
    },
    data() {
      return { allData: [] }
    },
    watch: {
      data() {
        this.transformData()
      },
    },
    mounted() {
      this.transformData()
    },
    created() {},

    methods: {
      handleCommand(data, value) {
        console.log(value)
      },
      render(h, { node, data, store }) {
        let list = data.isLeaf ? this.house_drop : this.building_drop
        return (
          <div style={{ with: '100%' }}>
            {data.isLeaf ? (
              <i class="el-icon-house"></i>
            ) : (
              <i class="el-icon-office-building"></i>
            )}
            {data.partName}
            <el-dropdown
              placement="bottom-start"
              trigger="click"
              on-command={this.handleCommand.bind(this, data)}
            >
              <span class="el-dropdown-link">
                <i class="el-icon-arrow-down el-icon--right"></i>
              </span>
              <el-dropdown-menu slot="dropdown">
                {list.map((item) => (
                  <el-dropdown-item command={item.op}>
                    {item.value}
                  </el-dropdown-item>
                ))}
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        )
      },
      transformData() {
        let AllData = _.cloneDeep(this.data)
        // console.log(AllData)
        //   isLeaf: false, parentId: '',partId: '0',partLevel: 0, partName: 'NO1',sort: 0,
        let treeMapList = AllData.reduce((memo, current) => {
          memo[current['partId']] = current
          return memo
        }, {})
        let treeData = AllData.reduce((array, current) => {
          let parentId = current.parentId
          let parent = treeMapList[parentId]
          if (parent) {
            current.isLeaf = true
            parent.children
              ? parent.children.push(current)
              : (parent.children = [current])
          } else if (parentId === '0') {
            //根元素
            current.isLeaf = false
            array.push(current)
          }
          return array
        }, [])
        this.allData = treeData
        // console.log(treeData)
      },
    },
  }
</script>

<style lang="scss" scoped>
  .el-tree {
    width: 50%;
    .el-dropdown {
      float: right;
    }
  }
</style>
