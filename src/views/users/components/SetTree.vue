<template>
  <el-dialog :title="title" :visible.sync="dialogFormVisible" @close="close">
    <div class="transfer">
      <i-tree-transfer
        v-model="value"
        :data="data"
        filterable
      ></i-tree-transfer>
      <div>
        <p>v-model: {{ value }}</p>
      </div>
    </div>
    <div slot="footer" class="dialog-footer">
      <el-button @click="close">取 消</el-button>
      <el-button type="primary" @click="save">确 定</el-button>
    </div>
  </el-dialog>
</template>

<script>
  import { Register } from '@/api/user'
  import ITreeTransfer from '@/components/ITreeTransfer'
  export default {
    name: 'SetTree',
    components: { ITreeTransfer },
    data() {
      return {
        value: [],
        data: [
          {
            key: 1,
            label: '备选项1',
            disabled: false,
            children: [
              {
                key: 11,
                label: '备选项11',
                disabled: false,
                children: [
                  { key: 111, label: '备选项111', disabled: false },
                  { key: 112, label: '备选项112', disabled: false },
                  { key: 113, label: '备选项113', disabled: false },
                ],
              },
              { key: 12, label: '备选项12', disabled: false },
              { key: 13, label: '备选项13', disabled: false },
            ],
          },
          { key: 2, label: '备选项2', disabled: false },
          { key: 3, label: '备选项3', disabled: false },
          { key: 4, label: '备选项4', disabled: false },
          { key: 5, label: '备选项5', disabled: false },
        ],
        form: {
          userName: '',
          phone: '',
          roleId: '4',
          wxId: '',
          password: '',
        },
        title: '',
        dialogFormVisible: false,
      }
    },
    created() {
      // this.form.roleId=this.StatusOptions[3].key
    },

    methods: {
      getCheckedNodes() {
        console.log(this.$refs.tree.getCheckedNodes())
      },
      getCheckedKeys() {
        console.log(this.$refs.tree.getCheckedKeys())
      },
      setCheckedNodes() {
        this.$refs.tree.setCheckedNodes([
          {
            id: 5,
            label: '二级 2-1',
          },
          {
            id: 9,
            label: '三级 1-1-1',
          },
        ])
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
          this.title = '配置地产或房源'
          console.log(row)
          this.form = Object.assign({}, row)
        }
        this.dialogFormVisible = true
      },
      close() {
        this.dialogFormVisible = false
      },
      save() {
        this.$refs['form'].validate(async (valid) => {
          if (valid) {
            const { msg } = await Register(this.form)
            this.$baseMessage(msg, 'success')
            this.$emit('fetch-data')
            this.close()
          } else {
            return false
          }
        })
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
