<template>
  <el-dialog
    :title="title"
    :visible.sync="dialogFormVisible"
    width="1000"
    @close="close"
  >
    <div class="transfer">
      <i-tree-transfer
        v-model="value"
        :data="allData"
        filterable
        :right-default-checked="bindData"
        @change="handleChange"
      ></i-tree-transfer>
      <!-- <div>
        <p>v-model: {{ value }}</p>
      </div> -->
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button @click="close">取 消</el-button>
      <el-button type="primary" @click="save">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { getAllPart, getBindData } from '@/api/tree'
  import ITreeTransfer from '@/components/ITreeTransfer'
  import { setMapTree } from '@/api/building'

  import _ from 'lodash'

  export default {
    name: 'SetMapTree',
    components: { ITreeTransfer },
    data() {
      return {
        //已添加功能树id数组
        allData: [],
        value: [],
        data: [],
        title: '',
        dialogFormVisible: false,
        item: { estateType: 2 },
        bandedData: [],
        bindData: [],
      }
    },
    created() {
      this.fetchTree()
    },

    methods: {
      async save() {
        this.item.partIdList = this.value
        const { data } = await setMapTree(this.item)
        if (data.message == '成功') {
          this.$baseMessage('更新成功', 'success')
          this.close()
        }
      },
      getCheckedNodes() {
        console.log(this.$refs.tree.getCheckedNodes())
      },
      getCheckedKeys() {
        console.log(this.$refs.tree.getCheckedKeys())
      },
      setCheckedNodes() {
        this.$refs.tree.setCheckedNodes()
      },
      setCheckedKeys() {
        this.$refs.tree.setCheckedKeys([3])
      },
      resetChecked() {
        this.$refs.tree.setCheckedKeys([])
      },
      handleChange(value, direction, movedKeys) {
        console.log(value, direction, movedKeys)
      },
      showEdit(row) {
        if (!row) {
          console.log('未选择对应row')
        } else {
          this.title = '绑定映射树'
          this.item.estateId = row
          this.fetchBindTree()
          this.transformData()
        }
        this.dialogFormVisible = true
      },
      close() {
        this.dialogFormVisible = false
      },
      async fetchTree() {
        const { data: res } = await getAllPart()
        this.data = res.body
      },
      async fetchBindTree() {
        let _push_form = {}
        _push_form.parentId =
          'ncfaciwokvktcyfbaqpxoxnmctlbgzvmvofvdotymcwfgsgygetlwibyuooffesp'
        _push_form.estateId = this.item.estateId
        const { data: res } = await getBindData(_push_form)
        this.bandedData = res.body
      },
      transformData() {
        let AllData = _.cloneDeep(this.data)
        let treeMapList = AllData.reduce((memo, current) => {
          memo[current['partId']] = current
          return memo
        }, {})
        let treeData = AllData.reduce((array, current) => {
          let parentId = current.parentId
          let partLevel = current.partLevel
          current.id = current.partId
          current.disabled = false
          current.key = current.partId
          current.label = current.partName
          let parent = treeMapList[parentId]
          if (parent) {
            current.isLeaf = true
            parent.children
              ? parent.children.push(current)
              : (parent.children = [current])
          } else if (partLevel === 0 && current.partName == '地产信息') {
            //根元素
            current.isLeaf = false
            array.push(current)
          }
          return array
        }, [])
        this.allData = treeData
        let bind = _.cloneDeep(this.bandedData)
        let _treeMapList = bind.reduce((memo, current) => {
          memo[current['partId']] = current
          return memo
        }, {})
        let _treeData = bind.reduce((array, current) => {
          let parentId = current.parentId
          let partLevel = current.partLevel
          current.id = current.partId
          current.disabled = true
          current.key = current.partId
          current.label = current.partName
          let parent = _treeMapList[parentId]
          if (parent) {
            current.isLeaf = true
            parent.children
              ? parent.children.push(current)
              : (parent.children = [current])
          } else if (partLevel === 0 && current.partName == '地产信息') {
            //根元素
            current.isLeaf = false
            array.push(current)
          }
          return array
        }, [])
        this.bindData = _treeData
      },
    },
  }
</script>
<style lang="scss" scoped>
  .transfer {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
</style>
